import type { FormEvent } from 'react';
import { useTranslation } from 'react-i18next';

import { useSignupMutation } from '@entities/auth/api';
import { ROUTES } from '@shared/config';
import Button from '@shared/ui/Button';
import Input from '@shared/ui/Input';
import TextLink from '@shared/ui/TextLink';

import styles from './AuthForm.module.scss';

const SignupForm = () => {
  const { t } = useTranslation();

  const [ signup, { isLoading } ] = useSignupMutation();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    signup({
      email: String(formData.get('email') ?? ''),
      password: String(formData.get('password') ?? ''),
      language: 'ru',
    });
  };

  return (
    <>
      <form className={styles.form} noValidate onSubmit={handleSubmit}>
        <Input
          autoComplete='email'
          label={t('register.emailLabel')}
          name='email'
          placeholder={t('register.emailPlaceholder')}
          required
          type='email'
        />
        <Input
          autoComplete='new-password'
          label={t('register.passwordLabel')}
          name='password'
          placeholder={t('register.passwordPlaceholder')}
          required
          type='password'
        />
        <Input
          autoComplete='new-password'
          label={t('register.confirmPasswordLabel')}
          name='confirmPassword'
          placeholder={t('register.confirmPasswordPlaceholder')}
          required
          type='password'
        />

        <Button
          text={t('register.submitButton')}
          type='submit'
          isLoading={isLoading}
        />
      </form>

      <p className={styles.switchPrompt}>
        {t('register.switchPrompt')}
        {' '}
        <TextLink text={t('register.switchLink')} to={ROUTES.LOGIN} />
      </p>
      <span className={styles.demoNote}>{t('register.demoNote')}</span>
    </>
  );
};

export default SignupForm;
