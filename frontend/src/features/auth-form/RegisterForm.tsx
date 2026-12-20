import type { FormEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

import { ROUTES } from '@shared/config';
import Button from '@shared/ui/Button';

import styles from './AuthForm.module.scss';

const RegisterForm = () => {
  const { t } = useTranslation();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
  };

  return (
    <>
      <form className={styles.form} onSubmit={handleSubmit}>
        <label className={styles.field}>
          <span>{t('register.loginLabel')}</span>
          <input
            name="username"
            type="text"
            autoComplete="username"
            placeholder={t('register.loginPlaceholder')}
            required
          />
        </label>

        <label className={styles.field}>
          <span>{t('register.passwordLabel')}</span>
          <input
            name="password"
            type="password"
            autoComplete="new-password"
            placeholder={t('register.passwordPlaceholder')}
            required
          />
        </label>

        <label className={styles.field}>
          <span>{t('register.confirmPasswordLabel')}</span>
          <input
            name="confirmPassword"
            type="password"
            autoComplete="new-password"
            placeholder={t('register.confirmPasswordPlaceholder')}
            required
          />
        </label>

        <Button className={styles.submitButton} type="submit">
          {t('register.submitButton')}
          <span aria-hidden="true">↗</span>
        </Button>
      </form>

      <p className={styles.switchPrompt}>
        {t('register.switchPrompt')}
        {' '}
        <Link className={styles.textLink} to={ROUTES.SIGNIN}>
          {t('register.switchLink')}
        </Link>
      </p>
      <span className={styles.demoNote}>{t('register.demoNote')}</span>
    </>
  );
};

export default RegisterForm;
