import { Component } from 'react';
import { PROFILE } from '../data/profile';

class AcademicCredentialCard extends Component {
  constructor(props) {
    super(props);
    this.state = {
      institution: props.institution || PROFILE.institution,
      program: props.program || PROFILE.role,
      gpa: props.gpa || PROFILE.gpa,
      campus: props.campus || PROFILE.campus,
      highSchool: props.highSchool || PROFILE.highSchool,
    };
  }

  render() {
    const { institution, program, gpa, campus, highSchool } = this.state;
    const portraitUrl = `${import.meta.env.BASE_URL}profile-portrait.jpg`;

    return (
      <aside
        className="slate-dossier flex h-full flex-col justify-between gap-5"
        aria-label="Academic Profile Summary"
      >
        <div className="flex items-center gap-4">
          <div className="slate-well h-20 w-20 shrink-0 rounded-md">
            <img
              src={portraitUrl}
              alt="Bludylan Cyrus Pizarra formal portrait"
              width="80"
              height="80"
              fetchPriority="high"
              className="h-full w-full object-cover object-top"
            />
          </div>
          <div className="min-w-0 space-y-1">
            <p className="font-mono text-xs font-semibold text-[var(--text-muted)]">
              {institution}
            </p>
            <p className="text-base font-bold leading-snug text-[var(--heading)]">
              {program}
            </p>
            <p className="font-mono text-xs font-semibold tabular-nums text-[var(--text)]">
              GPA {gpa} · Expected {PROFILE.expectedGraduation}
            </p>
          </div>
        </div>

        <dl className="slate-divider grid grid-cols-1 gap-3 pt-4 text-sm">
          <div>
            <dt className="font-mono text-xs text-[var(--text-muted)]">
              Campus &amp; Location
            </dt>
            <dd className="mt-0.5 font-medium text-[var(--text)]">
              {campus} · {PROFILE.location}
            </dd>
          </div>
          <div>
            <dt className="font-mono text-xs text-[var(--text-muted)]">
              Secondary Education
            </dt>
            <dd className="mt-0.5 font-medium text-[var(--text)]">
              {highSchool}
            </dd>
          </div>
          <div>
            <dt className="font-mono text-xs text-[var(--text-muted)]">
              Languages
            </dt>
            <dd className="mt-0.5 font-medium text-[var(--text)]">
              {PROFILE.languages.join(' · ')}
            </dd>
          </div>
        </dl>
      </aside>
    );
  }
}

export default AcademicCredentialCard;
