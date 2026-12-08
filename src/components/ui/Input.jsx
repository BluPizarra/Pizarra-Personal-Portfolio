import { forwardRef } from 'react';
import { cn } from '../../lib/utils';

const Input = forwardRef(({ className = '', ...props }, ref) => (
  <input
    ref={ref}
    className={cn(
      'min-h-11 w-full rounded-md border border-[var(--control-border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] transition-colors duration-150 focus-visible:border-[var(--heading)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]',
      className
    )}
    {...props}
  />
));

Input.displayName = 'Input';

export default Input;
