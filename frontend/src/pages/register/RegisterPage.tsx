import { useTranslation } from 'react-i18next';

import { RegisterForm } from '@features/auth-form';
import AuthLayout from '@widgets/auth-layout';

const RegisterPage = () => {
  const { t } = useTranslation();

  return (
    <AuthLayout title={t('register.title')} description={t('register.description')}>
      <RegisterForm />
    </AuthLayout>
  );
};

export default RegisterPage;
