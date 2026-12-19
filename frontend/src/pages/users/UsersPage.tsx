import { useTranslation } from 'react-i18next';

const UsersPage = () => {
  const { t } = useTranslation();

  return (
    <main>
      <p>{t('users.title')}</p>
    </main>
  );
};

export default UsersPage;
