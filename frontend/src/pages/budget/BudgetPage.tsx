import { useTranslation } from 'react-i18next';

const BudgetPage = () => {
  const { t } = useTranslation();

  return (
    <main>
      <h1>{t('navigation.budget')}</h1>
    </main>
  );
};

export default BudgetPage;
