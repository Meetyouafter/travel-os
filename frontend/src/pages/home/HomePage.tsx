import { useTranslation } from 'react-i18next';

import { useGetUsersQuery } from '../../api/users/usersApi';

const HomePage = () => {
  const { t } = useTranslation();
  useGetUsersQuery();

  return (
    <main>
      <p>{t('common.appName')}</p>
    </main>
  );
};

export default HomePage;
