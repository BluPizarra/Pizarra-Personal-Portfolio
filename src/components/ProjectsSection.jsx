import { useCallback, useEffect, useMemo, useRef, useState, useTransition } from 'react';
import { CURATED_PROJECTS } from '../data/projects';
import { Badge } from './ui/Badge';
import Button from './ui/Button';
import { buttonVariants } from './ui/buttonVariants';
import { Dialog } from './ui/Dialog';
import Input from './ui/Input';
import { Label } from './ui/Label';

const CATEGORIES = [
  'All',
  'Web & UI',
  'Algorithms & Software',
  'Embedded & Hardware',
];

const GITHUB_API_URL =
  'https://api.github.com/users/BluPizarra/repos?sort=updated&per_page=30';
const GITHUB_CACHE_KEY = 'pizarra_github_repos_cache_v1';
const GITHUB_CACHE_TTL_MS = 30 * 60 * 1000;

const readCachedRepos = (allowStale = false) => {
  try {
    const raw = window.localStorage.getItem(GITHUB_CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed?.repos) || typeof parsed?.syncedAt !== 'number') {
      return null;
    }
    if (!allowStale && Date.now() - parsed.syncedAt > GITHUB_CACHE_TTL_MS) {
      return null;
    }
    return parsed.repos;
  } catch {
    return null;
  }
};

const writeCachedRepos = (repos) => {
  try {
    window.localStorage.setItem(
      GITHUB_CACHE_KEY,
      JSON.stringify({ syncedAt: Date.now(), repos })
    );
  } catch {
    // Ignore storage quota or private browsing errors.
  }
};

const fetchSnapshotRepos = async () => {
  try {
    const response = await fetch(`${import.meta.env.BASE_URL}github-repos.json`, {
      cache: 'no-cache',
    });
    if (!response.ok) return null;
    const data = await response.json();
    return Array.isArray(data) ? data : null;
  } catch {
    return null;
  }
};

const CloseXIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.4"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M18 6 6 18" />
    <path d="M6 6l12 12" />
  </svg>
);

const mergeGithubWithCurated = (apiRepos) => {
  const apiByName = new Map(
    apiRepos.map((repo) => [repo.name.toLowerCase(), repo])
  );

  const enriched = CURATED_PROJECTS.map((item) => {
    const live = apiByName.get(item.repoName.toLowerCase());
    return {
      ...item,
      id: item.repoName,
      stars: live?.stargazers_count ?? 0,
      language: live?.language || item.techStack[0],
      updatedAt: live?.pushed_at
        ? new Date(live.pushed_at).toLocaleDateString('en-US', {
            month: 'short',
            year: 'numeric',
          })
        : '2026',
      repoUrl: live?.html_url || item.repoUrl,
      summary: item.summary || live?.description || 'Public GitHub repository.',
      fromGitHubApi: Boolean(live),
    };
  });

  const curatedKeys = new Set(
    CURATED_PROJECTS.map((p) => p.repoName.toLowerCase())
  );
  const excludedKeys = new Set([
    'blupizarra',
    'my-poem',
    'webprog-it252',
    'pizarra-personal-portfolio',
    'mobprog-personal-profile',
  ]);
  const extras = apiRepos
    .filter(
      (repo) =>
        !repo.fork &&
        !curatedKeys.has(repo.name.toLowerCase()) &&
        !excludedKeys.has(repo.name.toLowerCase())
    )
    .map((repo) => ({
      id: repo.name,
      repoName: repo.name,
      title: repo.name.replace(/-/g, ' '),
      course: repo.language || 'GitHub',
      category:
        repo.language === 'C++'
          ? 'Embedded & Hardware'
          : repo.language === 'HTML' || repo.language === 'JavaScript'
            ? 'Web & UI'
            : 'Algorithms & Software',
      summary: repo.description || 'Public repository from @BluPizarra on GitHub.',
      techStack: [repo.language || 'Source Code', ...(repo.topics || []).slice(0, 3)],
      isCompleted: true,
      repoUrl: repo.html_url,
      liveUrl: repo.homepage || undefined,
      stars: repo.stargazers_count ?? 0,
      language: repo.language || 'Repository',
      updatedAt: repo.pushed_at
        ? new Date(repo.pushed_at).toLocaleDateString('en-US', {
            month: 'short',
            year: 'numeric',
          })
        : '2026',
      fromGitHubApi: true,
    }));

  return [...enriched, ...extras];
};

const ProjectsSection = () => {
  const [projects, setProjects] = useState(() => mergeGithubWithCurated([]));
  const [status, setStatus] = useState('loading');
  const [errorMsg, setErrorMsg] = useState('');
  const [syncNotice, setSyncNotice] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProject, setSelectedProject] = useState(null);
  const [isPending, startTransition] = useTransition();
  const searchInputRef = useRef(null);

  const loadRepos = useCallback(async (forceRefresh = false) => {
    setErrorMsg('');
    setSyncNotice('');

    if (!forceRefresh) {
      const freshCache = readCachedRepos(false);
      if (freshCache) {
        setProjects(mergeGithubWithCurated(freshCache));
        setStatus('ready');
        return;
      }
    }

    setStatus('loading');

    const loadFallbackCatalog = async (noticeText) => {
      const staleCache = readCachedRepos(true);
      const snapshotRepos = staleCache || (await fetchSnapshotRepos());
      if (snapshotRepos) {
        setProjects(mergeGithubWithCurated(snapshotRepos));
        setStatus('ready');
        if (forceRefresh && noticeText) {
          setSyncNotice(noticeText);
        }
        return true;
      }
      return false;
    };

    try {
      const response = await fetch(GITHUB_API_URL, {
        headers: { Accept: 'application/vnd.github+json' },
      });

      if (response.status === 403 || response.status === 429) {
        const usedFallback = await loadFallbackCatalog(
          'GitHub API rate limit reached on this network. Showing verified repository snapshot.'
        );
        if (!usedFallback) {
          setProjects(mergeGithubWithCurated([]));
          setStatus('ready');
          if (forceRefresh) {
            setSyncNotice(
              'GitHub API rate limit reached on this network. Showing verified local repository catalog.'
            );
          }
        }
        return;
      }

      if (!response.ok) {
        throw new Error(`GitHub API responded with status ${response.status}.`);
      }

      const data = await response.json();
      if (!Array.isArray(data)) {
        throw new Error('Unexpected response format from GitHub API.');
      }

      writeCachedRepos(data);
      setProjects(mergeGithubWithCurated(data));
      setStatus('ready');
    } catch (err) {
      const usedFallback = await loadFallbackCatalog(
        'Live GitHub sync is currently unreachable. Showing verified repository snapshot.'
      );
      if (usedFallback) return;

      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Unable to reach GitHub API right now.'
      );
      setProjects(mergeGithubWithCurated([]));
      setStatus('error');
    }
  }, []);

  useEffect(() => {
    loadRepos(false);
  }, [loadRepos]);

  const handleCategoryChange = (nextCategory) => {
    startTransition(() => {
      setCategoryFilter(nextCategory);
    });
  };

  const handleSelectProject = useCallback((project) => {
    setSelectedProject(project);
  }, []);

  const visibleProjects = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    return projects.filter((proj) => {
      const matchesCategory =
        categoryFilter === 'All' || proj.category === categoryFilter;
      if (!matchesCategory) return false;
      if (!query) return true;

      return (
        proj.title.toLowerCase().includes(query) ||
        proj.course.toLowerCase().includes(query) ||
        proj.summary.toLowerCase().includes(query) ||
        proj.techStack.some((t) => t.toLowerCase().includes(query))
      );
    });
  }, [projects, categoryFilter, searchTerm]);

  const handleReset = () => {
    setSearchTerm('');
    setCategoryFilter('All');
    searchInputRef.current?.focus();
  };

  return (
    <section aria-labelledby="projects-heading" className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border)] pb-4">
        <div>
          <h1 id="projects-heading" className="fluid-h1 font-extrabold text-[var(--heading)]">
            GitHub Projects
          </h1>
          <p className="mt-1 max-w-[65ch] text-sm text-[var(--text-muted)] sm:text-base">
            Live public repositories from @BluPizarra synced via the GitHub API alongside coursework builds.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="font-mono text-xs text-[var(--text-muted)] tabular-nums">
            {visibleProjects.length} of {projects.length} shown
          </span>
          <Button variant="outline" size="sm" onClick={() => loadRepos(true)} disabled={status === 'loading'}>
            {status === 'loading' ? 'Syncing...' : 'Refresh GitHub'}
          </Button>
        </div>
      </div>

      {status === 'loading' && (
        <div
          role="status"
          className="rounded-md border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm font-medium text-[var(--text)]"
        >
          Syncing live repository metadata from GitHub (@BluPizarra)...
        </div>
      )}

      {status === 'ready' && syncNotice && (
        <div
          role="status"
          className="rounded-md border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--text-muted)]"
        >
          {syncNotice}
        </div>
      )}

      {status === 'error' && (
        <div
          role="alert"
          className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-[var(--danger-border)] bg-[var(--danger-bg)] px-4 py-3 text-sm text-[var(--danger-text)]"
        >
          <span>
            Live GitHub sync unavailable ({errorMsg}). Showing verified local repository catalog instead.
          </span>
          <Button variant="outline" size="sm" onClick={() => loadRepos(true)}>
            Retry Sync
          </Button>
        </div>
      )}

      <div className="flex flex-col gap-4 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="w-full lg:max-w-xs">
          <Label htmlFor="project-search-input">Search repositories</Label>
          <Input
            ref={searchInputRef}
            id="project-search-input"
            type="search"
            placeholder="Title, course (USERDES), or tech..."
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />
        </div>

        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Filter projects by category"
        >
          {CATEGORIES.map((category) => {
            const active = categoryFilter === category;
            return (
              <Button
                key={category}
                variant={active ? 'primary' : 'outline'}
                size="sm"
                aria-pressed={active}
                onClick={() => handleCategoryChange(category)}
              >
                {category}
              </Button>
            );
          })}
        </div>
      </div>

      {visibleProjects.length > 0 ? (
        <div
          className={`grid grid-cols-1 gap-5 md:grid-cols-2 ${
            isPending ? 'opacity-75' : 'opacity-100'
          }`}
        >
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              className="flex flex-col justify-between gap-4 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5 transition-colors duration-150 hover:border-[var(--control-border)]"
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="slate">{project.course}</Badge>
                    <Badge
                      variant={project.isCompleted ? 'statusDone' : 'statusActive'}
                    >
                      {project.isCompleted ? 'Completed' : 'Active Lab'}
                    </Badge>
                  </div>
                  <span className="font-mono text-xs text-[var(--text-muted)]">
                    {project.updatedAt}
                  </span>
                </div>

                <h2 className="text-lg font-bold leading-snug text-[var(--heading)]">
                  {project.title}
                </h2>

                <p className="text-sm leading-relaxed text-[var(--text)]">
                  {project.summary}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <Badge key={tech} variant="default">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 border-t border-[var(--border)] pt-3.5">
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => handleSelectProject(project)}
                >
                  Inspect Details
                </Button>

                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={buttonVariants({ variant: 'outline', size: 'sm' })}
                >
                  GitHub Repo
                </a>

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className={buttonVariants({ variant: 'ghost', size: 'sm' })}
                  >
                    Live Demo
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div
          role="status"
          className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-8 text-center"
        >
          <h2 className="text-lg font-bold text-[var(--heading)]">
            No matching repositories
          </h2>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            No repositories matched &ldquo;{searchTerm.trim()}&rdquo; in {categoryFilter}.
          </p>
          <div className="mt-4">
            <Button variant="outline" size="md" onClick={handleReset}>
              Reset Search &amp; Filters
            </Button>
          </div>
        </div>
      )}

      <Dialog
        isOpen={Boolean(selectedProject)}
        onClose={() => setSelectedProject(null)}
        labelledBy="project-detail-title"
      >
        {selectedProject && (
          <>
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border)] bg-[var(--rail-bg)] px-5 py-4 text-[var(--rail-text)]">
              <div className="space-y-1">
                <p className="font-mono text-xs text-[var(--rail-muted)]">
                  {selectedProject.course} · {selectedProject.category}
                </p>
                <h3 id="project-detail-title" className="text-lg font-bold">
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close project details"
                onClick={() => setSelectedProject(null)}
                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md border border-[var(--control-border)] bg-[var(--surface)] text-[var(--text)] transition-colors hover:bg-[var(--surface-alt)]"
              >
                <CloseXIcon />
              </button>
            </div>

            <div className="space-y-4 p-5 text-sm leading-relaxed">
              <div className="flex flex-wrap items-center gap-2">
                <Badge
                  variant={
                    selectedProject.isCompleted ? 'statusDone' : 'statusActive'
                  }
                >
                  {selectedProject.isCompleted ? 'Completed' : 'Active Lab'}
                </Badge>
                <Badge variant="muted">
                  Updated {selectedProject.updatedAt}
                </Badge>
                {selectedProject.fromGitHubApi && (
                  <Badge variant="default">Synced from GitHub API</Badge>
                )}
              </div>

              <p className="text-[var(--text)]">{selectedProject.summary}</p>

              <div>
                <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  Technologies
                </p>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.techStack.map((tech) => (
                    <Badge key={tech} variant="default">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-3 border-t border-[var(--border)] pt-4">
                <a
                  href={selectedProject.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={buttonVariants({ variant: 'primary' })}
                >
                  Open GitHub Repository
                </a>
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className={buttonVariants({ variant: 'outline' })}
                  >
                    Open Live Deployment
                  </a>
                )}
              </div>
            </div>
          </>
        )}
      </Dialog>
    </section>
  );
};

export default ProjectsSection;
