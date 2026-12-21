import { useTranslation } from 'react-i18next';

const PreparationPage = () => {
  const { t } = useTranslation();

  return (
    <main>
      <h1>{t('navigation.preparation')}</h1>
    </main>
  );
};

export default PreparationPage;
