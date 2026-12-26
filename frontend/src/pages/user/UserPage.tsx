import { useTranslation } from 'react-i18next';

import type { User } from '@entities/user';
import { useGetUserQuery } from '@entities/user';
import Button from '@shared/ui/Button';

import styles from './UserPage.module.scss';

const fields = {
  id: true,
  login: true,
  email: true,
  avatar: true,
  first_name: true,
  last_name: true,
  bio: true,
  is_active: true,
  created_at: true,
  updated_at: true,
  language: true,
} satisfies Record<keyof User, true>;

const UserPage = () => {
  const { t } = useTranslation();
  const { data, isLoading, isFetching, isError, error, refetch } = useGetUserQuery(1);
  const user = isError ? undefined : data;
  const isRequestError = isError
    && !(error && 'status' in error && error.status === 'CUSTOM_ERROR');
  const isNotFound = error && 'status' in error && error.status === 404;

  if (isLoading) {
    return <main className={styles.page}><p role='status'>{t('user.loading')}</p></main>;
  }

  const formatValue = (value: User[keyof User]) => {
    if (value === null || value === '') {
      return t('user.empty');
    }

    if (typeof value === 'boolean') {
      return t(value ? 'user.yes' : 'user.no');
    }

    return String(value);
  };

  return (
    <div className={styles.page}>
      <main className={styles.content}>
        <div className={styles.intro}>
          <div>
            <p className={styles.eyebrow}>{t('user.account')}</p>
            <h1>{t('user.title')}</h1>
            <p className={styles.description}>{t('user.description')}</p>
          </div>
          <span className={styles.preview}>{t('user.preview')}</span>
        </div>
        <section aria-labelledby='user-profile-title'className={styles.card} >
          <div className={styles.cardHeader}>
            <h2 id='user-profile-title'>{t('user.profile')}</h2>
            <p>{t('user.summary')}</p>
          </div>
          {isRequestError ? (
            <div className={styles.message} role='alert'>
              <p>{t(isNotFound ? 'user.notFound' : 'user.error')}</p>
              <Button
                disabled={isFetching}
                text={t(isFetching ? 'user.loading' : 'serviceError.retry')}
                type='button'
                isLoading={isFetching}
                onClick={() => refetch()}
              />
            </div>
          ) : user ? (
            <dl className={styles.fields}>
              {(Object.keys(fields) as (keyof User)[]).map(field => (
                <div className={styles.field} key={field}>
                  <dt>{t(`user.fields.${field}`)}</dt>
                  <dd>{formatValue(user[field])}</dd>
                </div>
              ))}
            </dl>
          ) : (
            <p className={styles.message}>{t('user.empty')}</p>
          )}
        </section>
      </main>
    </div>
  );
};

export default UserPage;
