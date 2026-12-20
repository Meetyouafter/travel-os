import { useTranslation } from 'react-i18next';
import { NavLink } from 'react-router-dom';

import { ROUTES } from '@shared/config';

import styles from './Logo.module.scss';

const Logo = () => {
  const { t } = useTranslation();

  return (
    <NavLink to={ROUTES.HOME} className={styles.logo} aria-label={t('brand.homeLink')}>
      <span className={styles.logoIcon} aria-hidden="true">↗</span>
      {t('brand.prefix')}<span className={styles.logoOs}>{t('brand.suffix')}</span><span>.</span>
    </NavLink>
  );
};

export default Logo;
