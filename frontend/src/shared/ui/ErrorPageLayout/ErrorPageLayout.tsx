import type { ReactNode } from 'react';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';

import styles from './ErrorPageLayout.module.scss';

const ErrorPageLayout = ({ title, description, actions, illustration }: {
  title: string;
  description: string;
  actions: ReactNode;
  illustration: ReactNode;
}) => {
  const { t } = useTranslation();
  const appName = t('common.appName');

  useEffect(() => {
    const previousTitle = document.title;
    document.title = `${title} — ${appName}`;

    return () => {
      document.title = previousTitle;
    };
  }, [title, appName]);

  return (
    <main className={styles.page}>
      <div className={styles.content}>
        <div className={styles.message}>
          <h1>{title}</h1>
          <p>{description}</p>
          {actions}
        </div>
        {illustration}
      </div>
    </main>
  );
};

export default ErrorPageLayout;
