import { cn } from '../../lib/utils';

export const Label = ({ htmlFor, className = '', children }) => (
  <label
    htmlFor={htmlFor}
    className={cn(
      'mb-1.5 block text-sm font-semibold text-[var(--text)]',
      className
    )}
  >
    {children}
  </label>
);
