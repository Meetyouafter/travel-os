import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

import DepartureBoard from '../../components/500/DepartureBoard/DepartureBoard';

import styles from './ServiceErrorPage.module.scss';

const ServiceErrorPage = () => {
  const { t } = useTranslation();

  return (
    <main className={styles.page}>
      <div className={styles.content}>
        <div className={styles.message}>
          <h1>{t('serviceError.title')}</h1>
          <p>{t('serviceError.description')}</p>
          <div className={styles.actions}>
            <button type="button" className={styles.retry} onClick={() => window.location.reload()}>
              {t('serviceError.retry')}
            </button>
            <Link to="/" className={styles.homeLink}>{t('common.goHome')}</Link>
          </div>
        </div>
        <DepartureBoard />
      </div>
    </main>
  );
};

export default ServiceErrorPage;
