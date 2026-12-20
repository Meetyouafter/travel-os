import cns from 'classnames';
import type { ComponentProps } from 'react';

import styles from './Button.module.scss';

type ButtonProps = ComponentProps<'button'> & {
  variant?: 'primary' | 'secondary';
};

const Button = ({ type = 'button', variant = 'primary', className, ...props }: ButtonProps) => (
  <button
    {...props}
    type={type}
    className={cns(styles.button, styles[variant], className)}
  />
);

export default Button;
