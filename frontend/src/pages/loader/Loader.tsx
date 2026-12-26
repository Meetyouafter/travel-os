import { useTheme } from '@shared/theme/useTheme';

import NightSky from './Scene/NightSky/NightSky';
import SailingStage from './Scene/SailingStage/SailingStage';
import Seagulls from './Scene/Seagulls/Seagulls';

import styles from './Loader.module.scss';

const Loader = () => {
  const { theme } = useTheme();

  return (
    <div className={styles.loaderPage} data-theme={theme}>
      <div aria-hidden='true'className={styles.oceanSky} >
        {theme === 'dark' ? <NightSky /> : <div className={styles.oceanSun} />}
        <Seagulls />
      </div>
      <SailingStage />
    </div>
  );
};

export default Loader;
