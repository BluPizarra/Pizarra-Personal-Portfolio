import { cn } from '../../lib/utils';

export const Card = ({ className = '', children, ...props }) => (
  <div
    className={cn(
      'rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] transition-colors duration-150',
      className
    )}
    {...props}
  >
    {children}
  </div>
);

export const CardHeader = ({ className = '', children, ...props }) => (
  <div className={cn('px-5 pt-5', className)} {...props}>
    {children}
  </div>
);

export const CardTitle = ({ className = '', children, ...props }) => (
  <h3
    className={cn(
      'text-lg font-bold leading-snug text-[var(--heading)]',
      className
    )}
    {...props}
  >
    {children}
  </h3>
);

export const CardContent = ({ className = '', children, ...props }) => (
  <div className={cn('px-5 pb-5', className)} {...props}>
    {children}
  </div>
);
