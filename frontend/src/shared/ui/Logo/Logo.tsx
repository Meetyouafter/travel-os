import { useTranslation } from 'react-i18next';
import { NavLink } from 'react-router-dom';

import { ROUTES } from '@shared/config';

import styles from './Logo.module.scss';

const Logo = () => {
  const { t } = useTranslation();

  return (
    <NavLink aria-label={t('brand.homeLink')}className={styles.logo} to={ROUTES.HOME} >
      <img
        alt=''className={styles.image}
        height={30}
        src='/logo/logo.svg'
        width={195}
        
      />
    </NavLink>
  );
};

export default Logo;
