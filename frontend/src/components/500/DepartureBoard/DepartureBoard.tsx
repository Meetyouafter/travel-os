import { useTranslation } from 'react-i18next';

import styles from './DepartureBoard.module.scss';

const DepartureBoard = () => {
  const { t } = useTranslation();

  return (
    <div className={styles.board} aria-hidden="true">
      <div className={styles.heading}>
        <span className={styles.icon}>✈</span>
        {t('serviceError.departures')}
      </div>
      <dl className={styles.row}>
        <div>
          <dt>{t('serviceError.flight')}</dt>
          <dd className={styles.flap}>OS 500</dd>
        </div>
        <div>
          <dt>{t('serviceError.status')}</dt>
          <dd className={`${styles.flap} ${styles.delay}`}>{t('serviceError.delayed')}</dd>
        </div>
      </dl>
    </div>
  );
};

export default DepartureBoard;
