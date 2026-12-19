import NightSky from '../../components/LoaderScene/NightSky/NightSky';
import SailingStage from '../../components/LoaderScene/SailingStage/SailingStage';
import Seagulls from '../../components/LoaderScene/Seagulls/Seagulls';
import { useTheme } from '../../shared/theme/useTheme';

import styles from './Loader.module.scss';

const Loader = () => {
  const { theme } = useTheme();

  return <div className={styles.loaderPage} data-theme={theme}>
    <div className={styles.oceanSky} aria-hidden="true">
      {theme === 'dark' ? <NightSky /> : <div className={styles.oceanSun} />}
      <Seagulls />
    </div>
    <SailingStage />
  </div>;
};

export default Loader;
