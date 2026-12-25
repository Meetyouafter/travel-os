import cns from 'classnames';
import type { ComponentProps } from 'react';

import styles from './Button.module.scss';

type ButtonProps = ComponentProps<'button'> & {
  isLoading?: boolean
  variant?: 'primary' | 'secondary';
  text: string
};

const Button = ({
  isLoading,
  text,
  type = 'button',
  variant = 'primary',
  className,
  ...props
}: ButtonProps) => (
  <button
    {...props}
    disabled={isLoading}
    type={type}
    className={cns(styles.button, styles[variant], className)}
  >
    {/* TODO */}
    {isLoading ? 'load' : text}
  </button>
);

export default Button;
