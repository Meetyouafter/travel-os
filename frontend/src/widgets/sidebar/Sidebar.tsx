import cns from 'classnames';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { NavLink } from 'react-router-dom';

import { ROUTES } from '@shared/config';
import Logo from '@shared/ui/Logo';

import styles from './Sidebar.module.scss';

const icons = {
  home: 'm3 10 9-7 9 7v10H3Zm6 10v-7h6v7',
  trips: 'M6 7h12v14H6ZM9 7V3h6v4M3 11v6m18-6v6',
  itinerary: 'M8 5h12M8 12h12M8 19h12M3 5h0m0 7h0m0 7h0',
  budget: 'M3 5h18v15H3ZM3 8h18m-6 4h6v5h-6Z',
  preparation: 'M9 5h11M9 12h11M9 19h11M2 5l2 2 3-4m-5 9 2 2 3-4m-5 9 2 2 3-4',
  packing: 'M5 7h14v14H5ZM9 7V3h6v4M9 11v6m6-6v6',
  bookings: 'M3 5h18v5a2 2 0 0 0 0 4v5H3v-5a2 2 0 0 0 0-4Zm13 0v14',
  documents: 'M5 3h9l5 5v13H5Zm9 0v5h5M9 12h6m-6 4h6',
  archive: 'M3 3h18v5H3Zm2 5v13h14V8m-10 5h6',
  profile: 'M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4 21v-2a8 8 0 0 1 16 0v2',
  users: 'M14 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM2 21v-2a8 8 0 0 1 16 0v2m1-17a4 4 0 0 1 0 8',
} as const;

const travelPages = [
  { key: 'trips', to: ROUTES.TRIPS },
  { key: 'itinerary', to: ROUTES.ITINERARY },
  { key: 'budget', to: ROUTES.BUDGET },
  { key: 'preparation', to: ROUTES.PREPARATION },
  { key: 'packing', to: ROUTES.PACKING },
  { key: 'bookings', to: ROUTES.BOOKINGS },
  { key: 'documents', to: ROUTES.DOCUMENTS },
  { key: 'archive', to: ROUTES.ARCHIVE },
] as const;

const accountPages = [
  { key: 'profile', to: ROUTES.PROFILE },
  { key: 'users', to: ROUTES.ADMIN_USERS },
] as const;

const NavigationIcon = ({ name }: { name: keyof typeof icons }) => (
  <svg aria-hidden='true'fill='none' height='20' viewBox='0 0 24 24' width='20' >
    <path d={icons[name]} stroke='currentColor' strokeLinecap='round'strokeWidth='1.5'  />
  </svg>
);

const Sidebar = () => {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const closeMenu = () => setIsOpen(false);

  return (
    <aside className={styles.sidebar} onKeyDown={event => event.key === 'Escape' && closeMenu()}>
      <div className={styles.brand}>
        <Logo />
        <button
          aria-controls='application-navigation'
          aria-expanded={isOpen}
          aria-label={t(isOpen ? 'navigation.close' : 'navigation.open')}
          className={styles.toggle}
          type='button'
          onClick={() => setIsOpen(open => !open)}
        >
          <svg aria-hidden='true'height='22' viewBox='0 0 24 24' width='22' >
            <path
              d={isOpen ? 'm6 6 12 12M6 18 18 6' : 'M4 6h16M4 12h16M4 18h16'}
              fill='none'
              stroke='currentColor'
              strokeLinecap='round'strokeWidth='1.5'
              
            />
          </svg>
        </button>
      </div>
      <nav
        aria-label={t('navigation.label')}
        className={cns(styles.navigation, { [styles.open]: isOpen })}
        id='application-navigation'
        
      >
        <NavLink
          className={({ isActive }) => cns(styles.link, { [styles.active]: isActive })}
          end
          to={ROUTES.HOME}
          onClick={closeMenu}
        >
          <NavigationIcon name='home' />
          {t('navigation.home')}
        </NavLink>
        <div>
          <h2 className={styles.groupTitle}>{t('navigation.travel')}</h2>
          <ul className={styles.list}>
            {travelPages.map(page => (
              <li key={page.key}>
                <NavLink
                  className={({ isActive }) => cns(styles.link, { [styles.active]: isActive })}
                  to={page.to}
                  onClick={closeMenu}
                >
                  <NavigationIcon name={page.key} />
                  {t(`navigation.${page.key}`)}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
        <div className={styles.account}>
          <h2 className={styles.groupTitle}>{t('navigation.account')}</h2>
          <ul className={styles.list}>
            {accountPages.map(page => (
              <li key={page.key}>
                <NavLink
                  className={({ isActive }) => cns(styles.link, { [styles.active]: isActive })}
                  to={page.to}
                  onClick={closeMenu}
                >
                  <NavigationIcon name={page.key} />
                  {t(`navigation.${page.key}`)}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </aside>
  );
};

export default Sidebar;
