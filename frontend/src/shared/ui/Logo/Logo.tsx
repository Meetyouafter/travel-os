import { useTranslation } from 'react-i18next';
import { NavLink } from 'react-router-dom';

import { ROUTES } from '@shared/config';

import styles from './Logo.module.scss';

const Logo = () => {
  const { t } = useTranslation();

  return (
    <NavLink to={ROUTES.HOME} className={styles.logo} aria-label={t('brand.homeLink')}>
      <img
        className={styles.image}
        src='/logo/logo.svg'
        width={195}
        height={30}
        alt=''
      />
    </NavLink>
  );
};

export default Logo;
