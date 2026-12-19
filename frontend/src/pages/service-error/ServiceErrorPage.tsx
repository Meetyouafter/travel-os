import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

import ErrorPageLayout from '@shared/ui/ErrorPageLayout/ErrorPageLayout';

import styles from './ServiceErrorPage.module.scss';

import DepartureBoard from './DepartureBoard/DepartureBoard';

const ServiceErrorPage = () => {
  const { t } = useTranslation();

  return (
    <ErrorPageLayout
      title={t('serviceError.title')}
      description={t('serviceError.description')}
      actions={(
        <div className={styles.actions}>
          <button type="button" className={styles.retry} onClick={() => window.location.reload()}>
            {t('serviceError.retry')}
          </button>
          <Link to="/" className={styles.homeLink}>{t('common.goHome')}</Link>
        </div>
      )}
      illustration={<DepartureBoard />}
    />
  );
};

export default ServiceErrorPage;
