import { useTranslation } from 'react-i18next';

import styles from './BoardingPass.module.scss';

const BoardingPass = () => {
  const { t } = useTranslation();

  return (
    <div className={styles.wrap}>
      <div className={styles.ticket}>
        <div className={styles.main}>
          <div className={styles.top}>
            <span className={styles.brand}>
              {t('brand.prefix')}<span>{t('brand.suffix')}</span>.
            </span>
            <span className={styles.label}>{t('notFound.ticketType')}</span>
          </div>

          <div className={styles.route}>
            <div className={styles.stop}>
              <span className={styles.label}>{t('notFound.from')}</span>
              <strong className={styles.airport} aria-hidden='true'>TOS</strong>
              <span className={styles.place}>{t('notFound.fromName')}</span>
            </div>
            <span className={styles.flightPath} aria-hidden='true'><span>✈</span></span>
            <div className={styles.stop}>
              <span className={styles.label}>{t('notFound.to')}</span>
              <strong className={styles.airport} aria-hidden='true'>???</strong>
              <span className={styles.place}>{t('notFound.toName')}</span>
            </div>
          </div>

          <div className={styles.details}>
            <div>
              <span className={styles.label}>{t('notFound.flight')}</span>
              <strong>OS 404</strong>
            </div>
            <span className={styles.stamp}>{t('notFound.status')}</span>
          </div>
        </div>

        <div className={styles.stub}>
          <span className={styles.code}>404</span>
          <span className={styles.barcode} aria-hidden='true' />
        </div>
      </div>
    </div>
  );
};

export default BoardingPass;
