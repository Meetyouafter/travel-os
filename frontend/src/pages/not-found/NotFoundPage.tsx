import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

import { ROUTES } from '@shared/config';
import ErrorPageLayout from '@shared/ui/ErrorPageLayout';

import BoardingPass from './BoardingPass/BoardingPass';

import styles from './NotFoundPage.module.scss';

const NotFoundPage = () => {
  const { t } = useTranslation();

  return (
    <ErrorPageLayout
      actions={(
        <Link className={styles.homeLink}to={ROUTES.HOME} >
          {t('common.goHome')}
          <span aria-hidden='true'>→</span>
        </Link>
      )}
      description={t('notFound.description')}
      illustration={<BoardingPass />}title={t('notFound.title')}
      
    />
  );
};

export default NotFoundPage;
