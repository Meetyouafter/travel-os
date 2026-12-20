import { useTranslation } from 'react-i18next';

import { LoginForm } from '@features/auth-form';
import AuthLayout from '@widgets/auth-layout';

const LoginPage = () => {
  const { t } = useTranslation();

  return (
    <AuthLayout title={t('login.title')} description={t('login.description')}>
      <LoginForm />
    </AuthLayout>
  );
};

export default LoginPage;
