import { useTranslation } from 'react-i18next';

const TripsPage = () => {
  const { t } = useTranslation();

  return (
    <main>
      <h1>{t('navigation.trips')}</h1>
    </main>
  );
};

export default TripsPage;
