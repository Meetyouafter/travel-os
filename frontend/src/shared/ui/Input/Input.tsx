import type { ComponentProps } from 'react';

import styles from './Input.module.scss';

type InputProps = ComponentProps<'input'> & {
  label: string;
};

const Input = ({ label, ...props }: InputProps) => (
  <label className={styles.field}>
    <span>{label}</span>
    <input {...props} className={styles.input} />
  </label>
);

export default Input;
