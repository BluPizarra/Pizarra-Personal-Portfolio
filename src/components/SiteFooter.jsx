import { PROFILE } from '../data/profile';

const CURRENT_YEAR = new Date().getFullYear();

const SiteFooter = () => (
  <footer className="mt-14 border-t border-[var(--border)] bg-[var(--surface)] text-[var(--text)]">
    <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-6">
      <div className="space-y-1">
        <p className="text-base font-bold text-[var(--heading)]">
          {PROFILE.fullName}
        </p>
        <p className="text-xs text-[var(--text-muted)]">
          {PROFILE.role} · {PROFILE.institution} · {PROFILE.campus}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <a
          href={PROFILE.githubUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-11 items-center rounded-md px-3 text-sm font-semibold text-[var(--text)] hover:bg-[var(--surface-alt)]"
        >
          GitHub
        </a>
        <a
          href={PROFILE.linkedinUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-11 items-center rounded-md px-3 text-sm font-semibold text-[var(--text)] hover:bg-[var(--surface-alt)]"
        >
          LinkedIn
        </a>
        <a
          href={`mailto:${PROFILE.email}`}
          className="inline-flex min-h-11 items-center rounded-md px-3 text-sm font-semibold text-[var(--text)] hover:bg-[var(--surface-alt)]"
        >
          Email
        </a>
      </div>
    </div>

    <div className="border-t border-[var(--border)] px-5 pb-20 pt-3 text-center font-mono text-xs text-[var(--text-muted)] lg:pb-4">
      &copy; {CURRENT_YEAR} {PROFILE.displayName}
    </div>
  </footer>
);

export default SiteFooter;
