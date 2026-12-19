import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { useTheme } from '@shared/theme/useTheme';

import styles from './Loader.module.scss';

import NightSky from './Scene/NightSky/NightSky';
import SailingStage from './Scene/SailingStage/SailingStage';
import Seagulls from './Scene/Seagulls/Seagulls';

const Loader = () => {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const [isPaused, setIsPaused] = useState(false);

  return (
    <div className={styles.loaderPage} data-theme={theme} data-paused={isPaused}>
      <div className={styles.oceanSky} aria-hidden="true">
        {theme === 'dark' ? <NightSky /> : <div className={styles.oceanSun} />}
        <Seagulls />
      </div>
      <button
        className={styles.pause}
        type="button"
        aria-pressed={isPaused}
        onClick={() => setIsPaused(paused => !paused)}
      >
        {t('loader.pauseAnimation')}
      </button>
      <SailingStage />
    </div>
  );
};

export default Loader;
