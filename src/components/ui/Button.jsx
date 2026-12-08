import { buttonVariants } from './buttonVariants';

const Button = ({
  variant = 'primary',
  size = 'md',
  type = 'button',
  className = '',
  children,
  ...props
}) => (
  <button
    type={type}
    className={buttonVariants({ variant, size, className })}
    {...props}
  >
    {children}
  </button>
);

export default Button;
