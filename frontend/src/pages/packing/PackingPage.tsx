import { useTranslation } from 'react-i18next';

const PackingPage = () => {
  const { t } = useTranslation();

  return (
    <main>
      <h1>{t('navigation.packing')}</h1>
    </main>
  );
};

export default PackingPage;
