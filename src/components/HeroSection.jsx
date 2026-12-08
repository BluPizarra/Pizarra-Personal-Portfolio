import { Link } from 'react-router-dom';
import { PROFILE, SERVICES_OFFERED } from '../data/profile';
import AcademicCredentialCard from './AcademicCredentialCard';
import GitHubContributions from './GitHubContributions';
import { buttonVariants } from './ui/buttonVariants';

const HeroSection = () => {
  const resumeHref = `${import.meta.env.BASE_URL}${PROFILE.resumeFile}`;

  return (
    <div className="space-y-8">
      <section
        aria-labelledby="hero-heading"
        className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch"
      >
        <div className="flex flex-col justify-between gap-6 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8 lg:col-span-7">
          <div className="space-y-4">
            <p className="font-mono text-sm font-medium text-[var(--text-muted)]">
              {PROFILE.fullName} · {PROFILE.role}
            </p>

            <h1
              id="hero-heading"
              className="fluid-h1 font-extrabold text-[var(--heading)]"
            >
              {PROFILE.serviceHeadline}
            </h1>

            <p className="max-w-[60ch] text-base leading-relaxed text-[var(--text)] sm:text-lg">
              {PROFILE.serviceSubheadline}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              to="/contact"
              className={buttonVariants({ variant: 'primary', size: 'lg' })}
            >
              Contact Me
            </Link>

            <a
              href={resumeHref}
              download={PROFILE.resumeFile}
              className={buttonVariants({ variant: 'outline', size: 'lg' })}
            >
              Download Resume
            </a>

            <Link
              to="/projects"
              className={buttonVariants({ variant: 'ghost', size: 'md' })}
            >
              Browse Projects
            </Link>

            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className={buttonVariants({ variant: 'ghost', size: 'md' })}
            >
              LinkedIn
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <AcademicCredentialCard />
        </div>
      </section>

      {/* Services Offered Overview */}
      <section aria-labelledby="services-heading" className="space-y-4">
        <div className="border-b border-[var(--border)] pb-3">
          <h2 id="services-heading" className="fluid-h2 font-bold text-[var(--heading)]">
            Services &amp; Capabilities
          </h2>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            What I build for academic teams, web engineering projects, and technical internships.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {SERVICES_OFFERED.map((service) => (
            <article
              key={service.id}
              className="flex flex-col justify-between gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5"
            >
              <div className="space-y-1.5">
                <p className="font-mono text-xs font-medium text-[var(--text-muted)]">
                  {service.scope}
                </p>
                <h3 className="text-lg font-bold text-[var(--heading)]">
                  {service.title}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--text)]">
                  {service.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <GitHubContributions />
    </div>
  );
};

export default HeroSection;
