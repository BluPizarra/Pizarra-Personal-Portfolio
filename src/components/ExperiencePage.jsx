import { Link } from 'react-router-dom';
import { PROFILE, SKILL_GROUPS } from '../data/profile';
import { Badge } from './ui/Badge';
import { buttonVariants } from './ui/buttonVariants';
import { Card, CardContent, CardHeader, CardTitle } from './ui/Card';

const ACADEMIC_TIMELINE = [
  {
    id: 'apc-bsit',
    period: '2025 - Expected 2029',
    title: 'Bachelor of Science in Information Technology',
    org: `${PROFILE.institution}, ${PROFILE.campus}`,
    details:
      `GPA ${PROFILE.gpa}. Coursework in Data Structures & Algorithms, Object-Oriented Programming, Web & Mobile Programming, Database Management, Information Security, Computer Organization, and Embedded Systems.`,
  },
  {
    id: 'tshs-stem',
    period: 'Graduated 2025',
    title: 'Senior High School · STEM Strand (With Honors)',
    org: 'Taguig Science High School, Taguig City',
    details:
      'Completed quantitative and experimental STEM capstone research including CARE-Bot hospital escort robotics, MediGO automation planning, and wastewater coagulation trials.',
  },
];

const ExperiencePage = () => (
  <div className="space-y-12">
    <section aria-labelledby="experience-heading" className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border)] pb-4">
        <div>
          <h1
            id="experience-heading"
            className="fluid-h1 font-extrabold text-[var(--heading)]"
          >
            Experience &amp; Skills
          </h1>
          <p className="mt-1 max-w-[65ch] text-sm text-[var(--text-muted)] sm:text-base">
            Academic progression, technical competencies, and practical engineering coursework.
          </p>
        </div>

        <Link
          to="/certifications"
          className={buttonVariants({ variant: 'outline', size: 'sm' })}
        >
          View All Certifications
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {ACADEMIC_TIMELINE.map((item) => (
          <article
            key={item.id}
            className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5"
          >
            <p className="font-mono text-xs font-semibold text-[var(--text-muted)]">
              {item.period}
            </p>
            <h2 className="mt-1 text-lg font-bold text-[var(--heading)]">
              {item.title}
            </h2>
            <p className="mt-0.5 text-sm font-semibold text-[var(--text)]">
              {item.org}
            </p>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)]">
              {item.details}
            </p>
          </article>
        ))}
      </div>
    </section>

    <section aria-labelledby="skills-heading" className="space-y-5">
      <div className="border-b border-[var(--border)] pb-3">
        <h2 id="skills-heading" className="fluid-h2 font-bold text-[var(--heading)]">
          Skills &amp; Engineering Practice
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {SKILL_GROUPS.map((group) => (
          <Card key={group.id} className="flex flex-col justify-between">
            <CardHeader className="space-y-2 pb-3">
              <CardTitle>{group.title}</CardTitle>
              <p className="text-sm leading-relaxed text-[var(--text-muted)]">
                {group.description}
              </p>
            </CardHeader>
            <CardContent className="pt-1">
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <Badge key={skill} variant="default">
                    {skill}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  </div>
);

export default ExperiencePage;
