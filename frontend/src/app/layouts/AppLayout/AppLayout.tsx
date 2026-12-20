import { useTranslation } from 'react-i18next';
import { Outlet, useNavigation } from 'react-router-dom';

import Sidebar from '@widgets/sidebar';

import styles from './AppLayout.module.scss';

const AppLayout = () => {
  const { t } = useTranslation();
  const navigation = useNavigation();

  return (
    <div className={styles.layout}>
      <a className={styles.skipLink} href='#page-content'>{t('navigation.skip')}</a>
      <Sidebar />
      <div className={styles.content} id='page-content' tabIndex={-1}>
        {navigation.state === 'loading'
          ? <p role='status'>{t('navigation.loading')}</p>
          : <Outlet />}
      </div>
    </div>
  );
};

export default AppLayout;
