import { useTranslation } from 'react-i18next';

const BookingsPage = () => {
  const { t } = useTranslation();

  return (
    <main>
      <h1>{t('navigation.bookings')}</h1>
    </main>
  );
};

export default BookingsPage;
