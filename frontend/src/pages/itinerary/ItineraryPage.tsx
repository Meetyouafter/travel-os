import { useTranslation } from 'react-i18next';

const ItineraryPage = () => {
  const { t } = useTranslation();

  return (
    <main>
      <h1>{t('navigation.itinerary')}</h1>
    </main>
  );
};

export default ItineraryPage;
