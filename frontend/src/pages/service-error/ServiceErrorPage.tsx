import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

import { ROUTES } from '@shared/config';
import Button from '@shared/ui/Button';
import ErrorPageLayout from '@shared/ui/ErrorPageLayout';

import DepartureBoard from './DepartureBoard/DepartureBoard';

import styles from './ServiceErrorPage.module.scss';

const ServiceErrorPage = () => {
  const { t } = useTranslation();

  return (
    <ErrorPageLayout
      actions={(
        <div className={styles.actions}>
          <Button
            text={t('serviceError.retry')}
            type='button'
            onClick={() => window.location.reload()}
          />
          <Link className={styles.homeLink}to={ROUTES.HOME} >{t('common.goHome')}</Link>
        </div>
      )}
      description={t('serviceError.description')}
      illustration={<DepartureBoard />}title={t('serviceError.title')}
      
    />
  );
};

export default ServiceErrorPage;
