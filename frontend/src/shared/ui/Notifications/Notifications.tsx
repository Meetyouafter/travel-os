import type { ParseKeys } from 'i18next';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';

import { NOTIFICATION_DISPLAY_TIME_MS } from '@shared/config';
import {
  notificationRemoved,
  type NotificationsState,
  type NotificationVariant,
} from '@shared/model/notifications';

import styles from './Notifications.module.scss';

type NotificationItemProps = {
  id: number;
  titleKey: ParseKeys;
  descriptionKey: ParseKeys;
  variant: NotificationVariant;
  index: number;
};

const NotificationItem = ({
  id,
  titleKey,
  descriptionKey,
  variant,
  index,
}: NotificationItemProps) => {
  const dispatch = useDispatch();
  const { t } = useTranslation();

  useEffect(() => {
    const timeout = window.setTimeout(
      () => dispatch(notificationRemoved(id)),
      NOTIFICATION_DISPLAY_TIME_MS,
    );

    return () => window.clearTimeout(timeout);
  }, [dispatch, id]);

  return (
    <div
      className={styles.notification}
      data-variant={variant}
      role={variant === 'error' ? 'alert' : 'status'}
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className={styles.content}>
        <strong className={styles.title}>{t(titleKey)}</strong>
        <p className={styles.description}>{t(descriptionKey)}</p>
      </div>
      <button
        aria-label={t('common.closeNotification')}
        className={styles.dismiss}
        onClick={() => dispatch(notificationRemoved(id))}
        type='button'
      >
        ×
      </button>
    </div>
  );
};

export const Notifications = () => {
  const notifications = useSelector(
    (state: { notifications: NotificationsState }) => state.notifications,
  );

  return (
    <div className={styles.container}>
      {notifications.map(({ id, titleKey, descriptionKey, variant }, index) => (
        <NotificationItem
          descriptionKey={descriptionKey}
          id={id}
          index={index}
          key={id}
          titleKey={titleKey}
          variant={variant}
        />
      ))}
    </div>
  );
};
