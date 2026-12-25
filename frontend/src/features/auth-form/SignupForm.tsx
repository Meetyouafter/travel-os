import type { FormEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

import { useSignupMutation } from '@entities/auth/api';
import { ROUTES } from '@shared/config';
import Button from '@shared/ui/Button';

import styles from './AuthForm.module.scss';

const SignupForm = () => {
  const { t } = useTranslation();

  const [ signup, { isLoading, error } ] = useSignupMutation();

  console.log(error);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    signup({
      email: '12wadddd3@mai44l.ru',
      login: '12aaaaaaaaaa55aaaa',
      password: '12awdawdawd3',
      language: 'ru',
    });
  };

  return (
    <>
      <form noValidate className={styles.form} onSubmit={handleSubmit}>
        <label className={styles.field}>
          <span>{t('register.loginLabel')}</span>
          <input
            name='username'
            type='text'
            autoComplete='username'
            placeholder={t('register.loginPlaceholder')}
            required
          />
        </label>

        <label className={styles.field}>
          <span>{t('register.passwordLabel')}</span>
          <input
            name='password'
            type='password'
            autoComplete='new-password'
            placeholder={t('register.passwordPlaceholder')}
            required
          />
        </label>

        <label className={styles.field}>
          <span>{t('register.confirmPasswordLabel')}</span>
          <input
            name='confirmPassword'
            type='password'
            autoComplete='new-password'
            placeholder={t('register.confirmPasswordPlaceholder')}
            required
          />
        </label>

        <Button
          className={styles.submitButton}
          type='submit'
          isLoading={isLoading}
          text={t('register.submitButton')}
        />
      </form>

      <p className={styles.switchPrompt}>
        {t('register.switchPrompt')}
        {' '}
        <Link className={styles.textLink} to={ROUTES.LOGIN}>
          {t('register.switchLink')}
        </Link>
      </p>
      <span className={styles.demoNote}>{t('register.demoNote')}</span>
    </>
  );
};

export default SignupForm;
