import { Trans, useTranslation } from 'react-i18next';

import styles from './SailingStage.module.scss';

import LoadingStatus from '../LoadingStatus/LoadingStatus';
import MoonReflection from '../MoonReflection/MoonReflection';
import OceanMountains from '../OceanMountains/OceanMountains';

const SailingStage = () => {
  const { t } = useTranslation();

  return <main className={styles.oceanStage}>
    <div className={styles.oceanCopy}>
      <p className={styles.eyebrow}>{t('loader.eyebrow')}</p>
      <h1><Trans t={t} i18nKey='loader.title' components={{ br: <br />, em: <em /> }} />
      </h1>
      <p>{t('loader.description')}</p>
    </div>
    <div className={styles.sailingLandscape}>
      <OceanMountains />
      <div className={styles.oceanWater} aria-hidden='true'>
        <svg
          className={styles.sailingWaterLines}
          viewBox='0 0 1200 200'
          preserveAspectRatio='none'
          fill='none'
        >
          {Array.from({ length: 10 }, (_, i) => <path key={i}
            d={`M-30 ${12 + i * 21}q90 ${i % 2 ? -3 : 3} 180 0t180 0 180 0 180 0 180 0 180 0 180 0`}
            opacity={.08 + i % 3 * .04}
          />)}
        </svg>
      </div>
      <div className={styles.sailingVessel} aria-hidden='true'>
        <div className={styles.sailingReflection}><MoonReflection />
        </div>
        <svg className={styles.sailingShip} viewBox='0 0 300 260' fill='none'>
          <path d='M152 20v181' stroke='#263b5d' strokeWidth='6' strokeLinecap='round' />
          <path d='m141 37-90 140h90V37Z' fill='#fff9e8' />
          <path d='m163 64 76 113h-76V64Z' fill='#ffc45b' />
          <path d='M45 195h213l-35 39H79l-34-39Z' fill='#fc7964' />
          <path d='M81 206h140' stroke='#fff9e8' strokeWidth='5' strokeLinecap='round' />
          <path d='m155 21 41 10-41 13' fill='#fc7964' />
        </svg>
      </div>
      <div className={styles.oceanStatus}><LoadingStatus />
        <span>{t('loader.footer')}</span></div>
    </div>
  </main>;
};

export default SailingStage;
