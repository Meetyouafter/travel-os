import { useTranslation } from 'react-i18next';

import styles from './LoadingStatus.module.scss';

const LoadingStatus = () => {
  const { t } = useTranslation();

  return <div className={styles.loadingStatus} role='status'>
    <span aria-hidden='true'className={styles.loadingDots} ><i/><i/><i/></span>
    {t('loader.status')}<span className={styles.srOnly}>{t('loader.announcement')}</span>
  </div>;
};

export default LoadingStatus;
