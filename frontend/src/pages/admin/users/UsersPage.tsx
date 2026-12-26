import { useTranslation } from 'react-i18next';

import { useGetUsersQuery } from '@entities/user';

import styles from './UsersPage.module.scss';

const statistics = ['total', 'today', 'week'] as const;

const UsersPage = () => {
  const { t } = useTranslation();
  const { data: users, isLoading, isError } = useGetUsersQuery();

  if (isLoading) {
    return <main className={styles.page}><p role='status'>{t('admin.users.loading')}</p></main>;
  }

  return (
    <div className={styles.page}>

      <main className={styles.content}>
        <div className={styles.intro}>
          <div>
            <p className={styles.eyebrow}>{t('admin.users.admin')}</p>
            <h1>{t('admin.users.title')}</h1>
            <p className={styles.description}>{t('admin.users.description')}</p>
          </div>
          <span className={styles.preview}>{t('admin.users.preview')}</span>
        </div>

        <dl className={styles.statistics}>
          {statistics.map(statistic => (
            <div className={styles.statistic} key={statistic}>
              <dt>{t(`admin.users.${statistic}`)}</dt>
              <dd
                aria-label={statistic === 'total' && users && !isError
                  ? undefined : t('admin.users.unavailable')}
              >
                {statistic === 'total' && users && !isError ? users.length : '—'}
              </dd>
            </div>
          ))}
        </dl>

        <section aria-labelledby='users-directory-title'className={styles.directory} >
          <div className={styles.toolbar}>
            <div>
              <h2 id='users-directory-title'>{t('admin.users.directory')}</h2>
              <p>{t('admin.users.directoryDescription')}</p>
            </div>
            <label className={styles.search}>
              <span>{t('admin.users.search')}</span>
              <input
                aria-describedby='users-search-hint'
                disabled
                placeholder={t('admin.users.searchPlaceholder')}
                type='search'
                
              />
              <span className={styles.searchHint} id='users-search-hint'>
                {t('admin.users.searchHint')}
              </span>
            </label>
          </div>

          <div className={styles.tableScroll}>
            <table aria-labelledby='users-directory-title'className={styles.table} >
              <thead>
                <tr>
                  <th scope='col'>{t('admin.users.username')}</th>
                  <th scope='col'>{t('admin.users.email')}</th>
                  <th scope='col'>{t('admin.users.registeredAt')}</th>
                  <th scope='col'>{t('admin.users.status')}</th>
                </tr>
              </thead>
              <tbody>
                {users && users.length > 0 ? users.map(user => (
                  <tr className={styles.userRow} key={user.id}>
                    <td>{user.login}</td>
                    <td>
                      {user.email ?? <span aria-label={t('admin.users.unavailable')}>—</span>}
                    </td>
                    <td><span aria-label={t('admin.users.unavailable')}>—</span></td>
                    <td>{t(user.is_active ? 'admin.users.active' : 'admin.users.inactive')}</td>
                  </tr>
                )) : (
                  <tr>
                    <td colSpan={4}>
                      <div className={styles.empty}>
                        <span aria-hidden='true'className={styles.emptyIcon} >↗</span>
                        <h3>{t('admin.users.emptyTitle')}</h3>
                        <p>
                          {t('admin.users.emptyDescription')}
                        </p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          {users && !isError && (
            <p className={styles.summary}>
              {t('admin.users.summary', { count: users.length })}
            </p>
          )}
        </section>
      </main>
    </div>
  );
};

export default UsersPage;
