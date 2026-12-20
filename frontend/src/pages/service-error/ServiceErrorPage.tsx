import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

import { ROUTES } from '@shared/config';
import Button from '@shared/ui/Button';
import ErrorPageLayout from '@shared/ui/ErrorPageLayout';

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
          <Button type='button' onClick={() => window.location.reload()}>
            {t('serviceError.retry')}
          </Button>
          <Link to={ROUTES.HOME} className={styles.homeLink}>{t('common.goHome')}</Link>
        </div>
      )}
      illustration={<DepartureBoard />}
    />
  );
};

export default ServiceErrorPage;
