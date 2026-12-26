import type { FormEvent } from 'react';
import { useTranslation } from 'react-i18next';

import { useLoginMutation } from '@entities/auth';
import { ROUTES } from '@shared/config';
import Button from '@shared/ui/Button';
import Input from '@shared/ui/Input';
import TextLink from '@shared/ui/TextLink';

import styles from './AuthForm.module.scss';

const LoginForm = () => {
  const { t } = useTranslation();

  const [ login ] = useLoginMutation();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    login({
      email: String(formData.get('email') ?? ''),
      password: String(formData.get('password') ?? ''),
    });
  };

  return (
    <>
      <form className={styles.form} onSubmit={handleSubmit}>
        <Input
          autoComplete='email'
          label={t('login.emailLabel')}
          name='email'
          placeholder={t('login.emailPlaceholder')}
          required
          type='email'
          
        />
        <Input
          autoComplete='current-password'
          label={t('login.passwordLabel')}
          name='password'
          placeholder={t('login.passwordPlaceholder')}
          type='password'
        />

        <Button
          text={t('login.submitButton')}
          type='submit'
        />
      </form>

      <p className={styles.switchPrompt}>
        {t('login.switchPrompt')}
        {' '}
        <TextLink text={t('login.switchLink')} to={ROUTES.SIGNUP} />
      </p>
      <span className={styles.demoNote}>{t('login.demoNote')}</span>
    </>
  );
};

export default LoginForm;
