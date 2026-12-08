import { cn } from '../../lib/utils';

const VARIANT_CLASSES = {
  primary:
    'border border-[#111111] bg-[#111111] text-[#ffffff] hover:bg-[#262626] hover:border-[#262626] active:bg-[#000000] dark:border-[#fafafa] dark:bg-[#fafafa] dark:text-[#0a0a0a] dark:hover:bg-[#e5e5e5] dark:hover:border-[#e5e5e5]',
  secondary:
    'border border-[#262626] bg-[#262626] text-[#ffffff] hover:bg-[#404040] dark:border-[#a3a3a3] dark:bg-[#262626] dark:text-[#fafafa] dark:hover:bg-[#333333]',
  outline:
    'border border-[var(--control-border)] bg-[var(--surface)] text-[var(--text)] hover:border-[var(--heading)] hover:bg-[var(--surface-alt)] active:bg-[var(--border)]',
  ghost:
    'border border-transparent bg-transparent text-[var(--text)] hover:bg-[var(--surface-alt)] active:bg-[var(--border)]',
};

const SIZE_CLASSES = {
  sm: 'min-h-11 px-3.5 py-2 text-xs',
  md: 'min-h-11 px-4 py-2.5 text-sm',
  lg: 'min-h-12 px-5 py-3 text-base',
};

export const buttonVariants = ({
  variant = 'primary',
  size = 'md',
  className = '',
} = {}) =>
  cn(
    'inline-flex items-center justify-center gap-2 rounded-md font-semibold tracking-tight focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] disabled:pointer-events-none disabled:opacity-50',
    VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary,
    SIZE_CLASSES[size] || SIZE_CLASSES.md,
    className
  );
