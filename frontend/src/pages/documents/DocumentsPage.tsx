import { useTranslation } from 'react-i18next';

const DocumentsPage = () => {
  const { t } = useTranslation();

  return (
    <main>
      <h1>{t('navigation.documents')}</h1>
    </main>
  );
};

export default DocumentsPage;
