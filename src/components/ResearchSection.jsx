import { useMemo, useState } from 'react';
import { RESEARCH_PAPERS } from '../data/research';
import { Badge } from './ui/Badge';
import Button from './ui/Button';
import { buttonVariants } from './ui/buttonVariants';
import { Dialog } from './ui/Dialog';

const RESEARCH_CATEGORIES = [
  'All',
  'UI/UX & User Design',
  'Quantitative & Math',
  'STEM & Robotics',
  'Business & Robotics',
  'Social Science',
];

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

const ResearchSection = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activePaper, setActivePaper] = useState(null);
  const [activePdfPaper, setActivePdfPaper] = useState(null);

  const visiblePapers = useMemo(() => {
    if (selectedCategory === 'All') return RESEARCH_PAPERS;
    return RESEARCH_PAPERS.filter((paper) => paper.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section aria-labelledby="research-heading" className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border)] pb-4">
        <div>
          <h1 id="research-heading" className="fluid-h1 font-extrabold text-[var(--heading)]">
            Research Papers &amp; Academic Work
          </h1>
          <p className="mt-1 max-w-[65ch] text-sm text-[var(--text-muted)] sm:text-base">
            View the full PDF manuscripts directly in-browser or inspect abstracts, proponents, and key findings across seven academic studies.
          </p>
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter research papers by discipline">
          {RESEARCH_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <Button
                key={category}
                variant={active ? 'primary' : 'outline'}
                size="sm"
                aria-pressed={active}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </Button>
            );
          })}
        </div>
      </div>

      <div className="space-y-4">
        {visiblePapers.map((paper) => {
          const pdfUrl = `${import.meta.env.BASE_URL}${paper.pdfFile}`;
          return (
            <article
              key={paper.id}
              className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5 transition-colors duration-150 hover:border-[var(--control-border)]"
            >
              <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="slate">{paper.category}</Badge>
                    <Badge variant="muted">{paper.date}</Badge>
                    <span className="font-mono text-xs text-[var(--text-muted)]">
                      {paper.institution} · {paper.course}
                    </span>
                  </div>

                  <h2 className="text-lg font-bold leading-snug text-[var(--heading)]">
                    {paper.title}
                  </h2>

                  <p className="max-w-[75ch] text-sm leading-relaxed text-[var(--text)]">
                    {paper.abstract}
                  </p>

                  <div className="flex flex-wrap gap-2 pt-1">
                    {paper.tags.map((tag) => (
                      <Badge key={tag} variant="default">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-2.5 lg:flex-col lg:items-end">
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => setActivePdfPaper(paper)}
                  >
                    View Paper (PDF)
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setActivePaper(paper)}
                  >
                    Read Findings
                  </Button>
                  <a
                    href={pdfUrl}
                    target="_blank"
                    rel="noreferrer"
                    className={buttonVariants({ variant: 'ghost', size: 'sm' })}
                  >
                    Open Tab
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Abstract & Key Findings Modal */}
      <Dialog
        isOpen={Boolean(activePaper)}
        onClose={() => setActivePaper(null)}
        labelledBy="research-modal-title"
        maxWidth="max-w-2xl"
      >
        {activePaper && (
          <>
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border)] bg-[var(--rail-bg)] px-5 py-4 text-[var(--rail-text)]">
              <div className="space-y-1">
                <p className="font-mono text-xs text-[var(--rail-muted)]">
                  {activePaper.institution} · {activePaper.date}
                </p>
                <h3 id="research-modal-title" className="text-lg font-bold leading-snug">
                  {activePaper.title}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close research findings"
                onClick={() => setActivePaper(null)}
                className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-md border border-[var(--control-border)] bg-[var(--surface)] text-[var(--text)] transition-colors hover:bg-[var(--surface-alt)]"
              >
                <CloseXIcon />
              </button>
            </div>

            <div className="space-y-5 p-5 text-sm leading-relaxed">
              <div className="grid grid-cols-1 gap-3 rounded-md border border-[var(--border)] bg-[var(--bg)] p-4 sm:grid-cols-2">
                <div>
                  <p className="font-mono text-xs font-semibold text-[var(--text-muted)]">
                    Course / Track
                  </p>
                  <p className="mt-0.5 font-medium text-[var(--text)]">
                    {activePaper.course}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-xs font-semibold text-[var(--text-muted)]">
                    Adviser / Instructor
                  </p>
                  <p className="mt-0.5 font-medium text-[var(--text)]">
                    {activePaper.adviser}
                  </p>
                </div>
              </div>

              <div>
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  Abstract
                </h4>
                <p className="mt-1.5 text-[var(--text)]">{activePaper.abstract}</p>
              </div>

              <div>
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  Key Findings
                </h4>
                <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[var(--text)]">
                  {activePaper.findings.map((finding) => (
                    <li key={finding}>{finding}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  Proponents
                </h4>
                <p className="mt-1.5 text-[var(--text-muted)]">
                  {activePaper.authors.join(' · ')}
                </p>
              </div>

              <div className="flex flex-wrap gap-3 border-t border-[var(--border)] pt-4">
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => {
                    const target = activePaper;
                    setActivePaper(null);
                    setActivePdfPaper(target);
                  }}
                >
                  View Full PDF
                </Button>
                <a
                  href={`${import.meta.env.BASE_URL}${activePaper.pdfFile}`}
                  download
                  className={buttonVariants({ variant: 'outline', size: 'sm' })}
                >
                  Download PDF
                </a>
              </div>
            </div>
          </>
        )}
      </Dialog>

      {/* Embedded PDF Document Viewer Modal */}
      <Dialog
        isOpen={Boolean(activePdfPaper)}
        onClose={() => setActivePdfPaper(null)}
        labelledBy="research-pdf-title"
        maxWidth="max-w-4xl"
      >
        {activePdfPaper && (
          <>
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border)] bg-[var(--rail-bg)] px-5 py-3.5 text-[var(--rail-text)]">
              <div className="min-w-0">
                <p className="font-mono text-xs text-[var(--rail-muted)]">
                  {activePdfPaper.course} · {activePdfPaper.date}
                </p>
                <h3 id="research-pdf-title" className="truncate text-base font-bold">
                  {activePdfPaper.shortTitle}
                </h3>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <a
                  href={`${import.meta.env.BASE_URL}${activePdfPaper.pdfFile}`}
                  download
                  className={buttonVariants({ variant: 'outline', size: 'sm' })}
                >
                  Download
                </a>
                <button
                  type="button"
                  aria-label="Close PDF viewer"
                  onClick={() => setActivePdfPaper(null)}
                  className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md border border-[var(--control-border)] bg-[var(--surface)] text-[var(--text)] transition-colors hover:bg-[var(--surface-alt)]"
                >
                  <CloseXIcon />
                </button>
              </div>
            </div>

            <div className="space-y-3 p-4">
              <iframe
                src={`${import.meta.env.BASE_URL}${activePdfPaper.pdfFile}`}
                title={`${activePdfPaper.title} PDF Preview`}
                width="100%"
                height="620"
                className="h-[68dvh] w-full rounded-md border border-[var(--border)] bg-white"
              />
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
                <span>
                  If your browser blocks embedded PDFs, open the manuscript directly in a new tab.
                </span>
                <a
                  href={`${import.meta.env.BASE_URL}${activePdfPaper.pdfFile}`}
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-[var(--heading)] underline underline-offset-4"
                >
                  Open Full PDF in New Tab
                </a>
              </div>
            </div>
          </>
        )}
      </Dialog>
    </section>
  );
};

export default ResearchSection;
