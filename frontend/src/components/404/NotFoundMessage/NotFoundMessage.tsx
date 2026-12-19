import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

import styles from './NotFoundMessage.module.scss';

const NotFoundMessage = () => {
  const { t } = useTranslation();

  return (
    <div className={styles.message}>
      <h1>{t('notFound.title')}</h1>
      <p>{t('notFound.description')}</p>
      <Link to="/" className={styles.homeLink}>
        {t('notFound.home')}
        <span aria-hidden="true">→</span>
      </Link>
    </div>
  );
};

export default NotFoundMessage;
