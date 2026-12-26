import { useTranslation } from 'react-i18next';
import { Outlet, useMatch } from 'react-router-dom';

import { ROUTES } from '@shared/config';
import Logo from '@shared/ui/Logo';

import styles from './AuthLayout.module.scss';

const AuthLayout = () => {
  const { t } = useTranslation();
  const isRegister = useMatch(ROUTES.SIGNUP);
  const translation = isRegister ? 'register' : 'login';

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <header className={styles.header}>
          <Logo />
        </header>

        <section aria-labelledby='auth-form-title'className={styles.authPanel} >
          <div className={styles.panelIntro}>
            <h1 id='auth-form-title'>{t(`${translation}.title`)}</h1>
            <p>{t(`${translation}.description`)}</p>
          </div>
          <Outlet />
        </section>
      </div>
    </main>
  );
};

export default AuthLayout;
