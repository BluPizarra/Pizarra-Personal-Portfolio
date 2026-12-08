import { cn } from '../../lib/utils';

const BADGE_VARIANTS = {
  default:
    'border border-[var(--border)] bg-[var(--surface-alt)] text-[var(--text)]',
  slate:
    'border border-[#111111] bg-[#111111] text-[#ffffff] dark:border-[#fafafa] dark:bg-[#fafafa] dark:text-[#0a0a0a]',
  muted:
    'border border-[var(--control-border)] bg-[var(--surface)] text-[var(--text-muted)]',
  statusDone:
    'border border-[#15803d] bg-[#f0fdf4] text-[#166534] dark:border-[#22c55e] dark:bg-[#052e16] dark:text-[#bbf7d0]',
  statusActive:
    'border border-[var(--control-border)] bg-[var(--surface-alt)] text-[var(--text)]',
};

export const Badge = ({ variant = 'default', className = '', children }) => (
  <span
    className={cn(
      'inline-flex items-center rounded-sm px-2.5 py-0.5 font-mono text-xs font-medium tracking-tight',
      BADGE_VARIANTS[variant] || BADGE_VARIANTS.default,
      className
    )}
  >
    {children}
  </span>
);
