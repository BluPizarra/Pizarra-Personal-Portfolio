import { useMemo, useState } from 'react';
import { CERTIFICATIONS } from '../data/certifications';
import { PROFILE } from '../data/profile';
import { Badge } from './ui/Badge';
import Button from './ui/Button';
import { buttonVariants } from './ui/buttonVariants';
import { Dialog } from './ui/Dialog';

const ISSUER_COUNTS = CERTIFICATIONS.reduce((acc, cert) => {
  acc[cert.issuer] = (acc[cert.issuer] || 0) + 1;
  return acc;
}, {});

const ISSUERS = [
  'All',
  ...Object.keys(ISSUER_COUNTS).sort(
    (a, b) => ISSUER_COUNTS[b] - ISSUER_COUNTS[a] || a.localeCompare(b)
  ),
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

const CertificationsPage = () => {
  const [issuerFilter, setIssuerFilter] = useState('All');
  const [previewCert, setPreviewCert] = useState(null);

  const visibleCerts = useMemo(() => {
    if (issuerFilter === 'All') return CERTIFICATIONS;
    return CERTIFICATIONS.filter((cert) => cert.issuer === issuerFilter);
  }, [issuerFilter]);

  return (
    <section aria-labelledby="certifications-heading" className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border)] pb-4">
        <div>
          <h1
            id="certifications-heading"
            className="fluid-h1 font-extrabold text-[var(--heading)]"
          >
            Certifications &amp; Credentials
          </h1>
          <p className="mt-1 max-w-[65ch] text-sm text-[var(--text-muted)] sm:text-base">
            All {CERTIFICATIONS.length} verified credentials across LinkedIn Learning, DataCamp, Microsoft Learn, Cisco, Oracle, IBM, Notion, Salesforce, and The Linux Foundation.
          </p>
        </div>

        <a
          href={`${PROFILE.linkedinUrl}/details/certifications/`}
          target="_blank"
          rel="noreferrer"
          className={buttonVariants({ variant: 'primary', size: 'sm' })}
        >
          Visit LinkedIn Certifications
        </a>
      </div>

      <div
        className="flex flex-wrap gap-2"
        role="group"
        aria-label="Filter certifications by issuer"
      >
        {ISSUERS.map((issuer) => {
          const active = issuerFilter === issuer;
          return (
            <Button
              key={issuer}
              variant={active ? 'primary' : 'outline'}
              size="sm"
              aria-pressed={active}
              onClick={() => setIssuerFilter(issuer)}
            >
              {issuer} ({issuer === 'All' ? CERTIFICATIONS.length : ISSUER_COUNTS[issuer]})
            </Button>
          );
        })}
      </div>

      {visibleCerts.length === 0 ? (
        <p className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6 text-sm text-[var(--text-muted)]">
          No certifications match the selected issuer filter.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleCerts.map((cert) => (
            <article
              key={cert.id}
              className="flex flex-col justify-between overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface)]"
            >
              <div className="aspect-[16/11] w-full overflow-hidden border-b border-[var(--border)] bg-[#ffffff]">
                <img
                  src={`${import.meta.env.BASE_URL}${cert.image}`}
                  alt={`${cert.title} certificate from ${cert.issuer}`}
                  width={cert.width}
                  height={cert.height}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-contain p-2"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between gap-4 p-5">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Badge variant="slate">{cert.issuer}</Badge>
                    <span className="font-mono text-xs text-[var(--text-muted)]">
                      {cert.date}
                    </span>
                  </div>

                  <h2 className="text-base font-bold leading-snug text-[var(--heading)]">
                    {cert.title}
                  </h2>

                  <p className="text-sm leading-relaxed text-[var(--text-muted)]">
                    {cert.summary}
                  </p>

                  <p className="truncate font-mono text-[11px] text-[var(--text-muted)]">
                    ID: {cert.credentialId}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 border-t border-[var(--border)] pt-3">
                  <a
                    href={cert.visitUrl}
                    target="_blank"
                    rel="noreferrer"
                    className={buttonVariants({ variant: 'primary', size: 'sm' })}
                  >
                    Visit
                  </a>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setPreviewCert(cert)}
                  >
                    Preview
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      <Dialog
        isOpen={Boolean(previewCert)}
        onClose={() => setPreviewCert(null)}
        labelledBy="cert-preview-title"
        maxWidth="max-w-3xl"
      >
        {previewCert && (
          <>
            <div className="flex items-center justify-between gap-4 border-b border-[var(--border)] bg-[var(--rail-bg)] px-5 py-3.5 text-[var(--rail-text)]">
              <div className="min-w-0">
                <p className="font-mono text-xs text-[var(--rail-muted)]">
                  {previewCert.issuer} · {previewCert.date}
                </p>
                <h3 id="cert-preview-title" className="truncate text-base font-bold">
                  {previewCert.title}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close certificate preview"
                onClick={() => setPreviewCert(null)}
                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md border border-[var(--control-border)] bg-[var(--surface)] text-[var(--text)] transition-colors hover:bg-[var(--surface-alt)]"
              >
                <CloseXIcon />
              </button>
            </div>

            <div className="space-y-4 p-5">
              <div className="overflow-hidden rounded-md border border-[var(--border)] bg-[#ffffff] p-2">
                <img
                  src={`${import.meta.env.BASE_URL}${previewCert.image}`}
                  alt={`${previewCert.title} certificate`}
                  width={previewCert.width}
                  height={previewCert.height}
                  className="mx-auto max-h-[65dvh] w-auto object-contain"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-3">
                <span className="truncate font-mono text-xs text-[var(--text-muted)]">
                  Credential ID: {previewCert.credentialId}
                </span>
                <a
                  href={previewCert.visitUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={buttonVariants({ variant: 'primary', size: 'sm' })}
                >
                  {previewCert.visitUrl.includes('linkedin.com')
                    ? 'Visit LinkedIn Certificate'
                    : 'Verify Credential'}
                </a>
              </div>
            </div>
          </>
        )}
      </Dialog>
    </section>
  );
};

export default CertificationsPage;
