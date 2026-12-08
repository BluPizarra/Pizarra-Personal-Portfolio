import { GEAR_ITEMS } from '../data/gear';
import { Badge } from './ui/Badge';
import { buttonVariants } from './ui/buttonVariants';

const GearSection = () => (
  <section aria-labelledby="gear-heading" className="space-y-6">
    <div className="border-b border-[var(--border)] pb-4">
      <h1 id="gear-heading" className="fluid-h1 font-extrabold text-[var(--heading)]">
        Workstation &amp; Everyday Gear
      </h1>
      <p className="mt-1 max-w-[62ch] text-sm text-[var(--text-muted)] sm:text-base">
        Hardware used for daily software development, UI viewport verification, campus coursework, and portable power.
      </p>
    </div>

    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {GEAR_ITEMS.map((item) => (
        <article
          key={item.id}
          className="flex flex-col justify-between overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface)]"
        >
          <div className="slate-well m-4 mb-0 flex aspect-square items-center justify-center bg-white p-4">
            <img
              src={`${import.meta.env.BASE_URL}${item.image}`}
              alt={`${item.name} (${item.modelCode}) product image`}
              width={item.width}
              height={item.height}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-contain"
            />
          </div>

          <div className="flex flex-1 flex-col justify-between gap-4 p-5">
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Badge variant="slate">{item.category}</Badge>
                <span className="font-mono text-xs text-[var(--text-muted)]">
                  {item.modelCode}
                </span>
              </div>

              <h2 className="text-lg font-bold leading-snug text-[var(--heading)]">
                {item.name}
              </h2>

              <p className="text-sm leading-relaxed text-[var(--text-muted)]">
                {item.summary}
              </p>

              <ul className="space-y-1 border-t border-[var(--border)] pt-3 text-xs text-[var(--text)]">
                {item.specs.map((spec) => (
                  <li key={spec} className="font-mono">
                    {spec}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <a
                href={item.referenceUrl}
                target="_blank"
                rel="noreferrer"
                className={buttonVariants({
                  variant: 'outline',
                  size: 'sm',
                  className: 'w-full',
                })}
              >
                Product Reference
              </a>
            </div>
          </div>
        </article>
      ))}
    </div>
  </section>
);

export default GearSection;
