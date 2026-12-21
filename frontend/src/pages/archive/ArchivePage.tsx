import { useTranslation } from 'react-i18next';

const ArchivePage = () => {
  const { t } = useTranslation();

  return (
    <main>
      <h1>{t('navigation.archive')}</h1>
    </main>
  );
};

export default ArchivePage;
