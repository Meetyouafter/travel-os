import { Trans, useTranslation } from 'react-i18next';

import LoadingStatus from '../LoadingStatus/LoadingStatus';
import MoonReflection from '../MoonReflection/MoonReflection';
import OceanMountains from '../OceanMountains/OceanMountains';

import styles from './SailingStage.module.scss';

const SailingStage = () => {
  const { t } = useTranslation();

  return <main className={styles.oceanStage}>
    <div className={styles.oceanCopy}>
      <p className={styles.eyebrow}>{t('loader.eyebrow')}</p>
      <h1><Trans components={{ br: <br />, em: <em /> }}i18nKey='loader.title' t={t}  />
      </h1>
      <p>{t('loader.description')}</p>
    </div>
    <div className={styles.sailingLandscape}>
      <OceanMountains />
      <div aria-hidden='true'className={styles.oceanWater} >
        <svg
          className={styles.sailingWaterLines}
          fill='none'preserveAspectRatio='none'
          viewBox='0 0 1200 200'
          
        >
          {Array.from({ length: 10 }, (_, i) => (
            <path
              d={[
                `M-30 ${12 + i * 21}q90 ${i % 2 ? -3 : 3} 180 0`,
                't180 0 180 0 180 0 180 0 180 0 180 0',
              ].join('')}
              key={i}
              opacity={.08 + i % 3 * .04}
            />
          ))}
        </svg>
      </div>
      <div aria-hidden='true'className={styles.sailingVessel} >
        <div className={styles.sailingReflection}><MoonReflection />
        </div>
        <svg className={styles.sailingShip} fill='none'viewBox='0 0 300 260' >
          <path d='M152 20v181' stroke='#263b5d' strokeLinecap='round'strokeWidth='6'  />
          <path d='m141 37-90 140h90V37Z' fill='#fff9e8' />
          <path d='m163 64 76 113h-76V64Z' fill='#ffc45b' />
          <path d='M45 195h213l-35 39H79l-34-39Z' fill='#fc7964' />
          <path d='M81 206h140' stroke='#fff9e8' strokeLinecap='round'strokeWidth='5'  />
          <path d='m155 21 41 10-41 13' fill='#fc7964' />
        </svg>
      </div>
      <div className={styles.oceanStatus}><LoadingStatus />
        <span>{t('loader.footer')}</span></div>
    </div>
  </main>;
};

export default SailingStage;
