import type { ReactNode } from 'react';

import Logo from '@shared/ui/Logo/Logo';

import styles from './AuthLayout.module.scss';

interface AuthLayoutProps {
  title: string;
  description: string;
  children: ReactNode;
}

const AuthLayout = ({ title, description, children }: AuthLayoutProps) => (
  <main className={styles.page}>
    <div className={styles.container}>
      <header className={styles.header}>
        <Logo />
      </header>

      <section className={styles.authPanel} aria-labelledby="auth-form-title">
        <div className={styles.panelIntro}>
          <h1 id="auth-form-title">{title}</h1>
          <p>{description}</p>
        </div>
        {children}
      </section>
    </div>
  </main>
);

export default AuthLayout;
