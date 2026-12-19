import { useTranslation } from 'react-i18next';

import { useGetUsersQuery } from '@entities/user';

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
