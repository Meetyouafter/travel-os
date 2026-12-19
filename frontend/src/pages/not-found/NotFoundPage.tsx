import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

import ErrorPageLayout from '../../shared/ui/ErrorPageLayout/ErrorPageLayout';
import BoardingPass from './BoardingPass/BoardingPass';

import styles from './NotFoundPage.module.scss';

const NotFoundPage = () => {
  const { t } = useTranslation();

  return (
    <ErrorPageLayout
      title={t('notFound.title')}
      description={t('notFound.description')}
      actions={(
        <Link to="/" className={styles.homeLink}>
          {t('common.goHome')}
          <span aria-hidden="true">→</span>
        </Link>
      )}
      illustration={<BoardingPass />}
    />
  );
};

export default NotFoundPage;
