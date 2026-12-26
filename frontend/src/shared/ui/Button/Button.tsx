import cns from 'classnames';
import type { ComponentProps } from 'react';

import styles from './Button.module.scss';

type ButtonProps = ComponentProps<'button'> & {
  isLoading?: boolean;
  variant?: 'primary' | 'secondary';
  text: string;
};

const Button = ({
  isLoading,
  text,
  type = 'button',
  variant = 'primary',
  className,
  disabled,
  ...props
}: ButtonProps) => (
  <button
    {...props}
    aria-busy={isLoading || undefined}
    className={cns(styles.button, styles[variant], className)}
    disabled={isLoading || disabled}
    type={type}
    
  >
    {isLoading ? <span aria-label='Loading'className={styles.spinner}  /> : null}
    {text}
  </button>
);

export default Button;
