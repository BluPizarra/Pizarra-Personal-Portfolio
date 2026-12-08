import { STACK_CATEGORIES } from '../data/profile';

const StackPage = () => (
  <section aria-labelledby="stack-heading" className="space-y-8">
    <div className="border-b border-[var(--border)] pb-4">
      <h1 id="stack-heading" className="fluid-h1 font-extrabold text-[var(--heading)]">
        Technical Stack
      </h1>
      <p className="mt-1 max-w-[65ch] text-sm text-[var(--text-muted)] sm:text-base">
        All languages, frontend frameworks, database systems, embedded hardware, and tooling grouped by category.
      </p>
    </div>

    <div className="space-y-8">
      {STACK_CATEGORIES.map((category) => (
        <section
          key={category.id}
          aria-labelledby={`stack-cat-${category.id}`}
          className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6"
        >
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--border)] pb-3">
            <h2
              id={`stack-cat-${category.id}`}
              className="text-lg font-bold text-[var(--heading)]"
            >
              {category.label}
            </h2>
            <p className="text-sm text-[var(--text-muted)]">{category.summary}</p>
          </div>

          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {category.items.map((tool) => (
              <li
                key={tool.name}
                className="flex flex-col justify-between gap-1 rounded-md border border-[var(--border)] bg-[var(--bg)] p-4"
              >
                <span className="text-base font-bold text-[var(--heading)]">
                  {tool.name}
                </span>
                <span className="font-mono text-xs text-[var(--text-muted)]">
                  {tool.role}
                </span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  </section>
);

export default StackPage;
