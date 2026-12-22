import type { FormEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

import { useLoginMutation } from '@entities/auth';
import { ROUTES } from '@shared/config';
import Button from '@shared/ui/Button';

import styles from './AuthForm.module.scss';

const LoginForm = () => {
  const { t } = useTranslation();

  const [ login ] = useLoginMutation();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    login();
  };

  return (
    <>
      <form className={styles.form} onSubmit={handleSubmit}>
        <label className={styles.field}>
          <span>{t('login.loginLabel')}</span>
          <input
            name='username'
            type='text'
            autoComplete='username'
            placeholder={t('login.loginPlaceholder')}
            // required
          />
        </label>

        <label className={styles.field}>
          <span>{t('login.passwordLabel')}</span>
          <input
            name='password'
            type='password'
            autoComplete='current-password'
            placeholder={t('login.passwordPlaceholder')}
            // required
          />
        </label>

        <Button className={styles.submitButton} type='submit'>
          {t('login.submitButton')}
          <span aria-hidden='true'>↗</span>
        </Button>
      </form>

      <p className={styles.switchPrompt}>
        {t('login.switchPrompt')}
        {' '}
        <Link className={styles.textLink} to={ROUTES.SIGNUP}>
          {t('login.switchLink')}
        </Link>
      </p>
      <span className={styles.demoNote}>{t('login.demoNote')}</span>
    </>
  );
};

export default LoginForm;
