import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { ParseKeys } from 'i18next';

export type NotificationVariant = 'info' | 'success' | 'error';

type NotificationContent = {
  titleKey: ParseKeys;
  descriptionKey: ParseKeys;
  variant?: NotificationVariant;
};

export type Notification = {
  id: number;
  titleKey: ParseKeys;
  descriptionKey: ParseKeys;
  variant: NotificationVariant;
};

export type NotificationsState = Notification[];

let nextNotificationId = 0;

const notificationsSlice = createSlice({
  name: 'notifications',
  initialState: [] as NotificationsState,
  reducers: {
    notificationAdded: {
      reducer: (state, action: PayloadAction<Notification>) => {
        state.push(action.payload);

        if (state.length > 5) {
          state.shift();
        }
      },
      prepare: ({ titleKey, descriptionKey, variant = 'info' }: NotificationContent) => ({
        payload: { id: ++nextNotificationId, titleKey, descriptionKey, variant },
      }),
    },
    notificationRemoved: (state, action: PayloadAction<number>) =>
      state.filter((notification) => notification.id !== action.payload),
  },
});

export const { notificationAdded, notificationRemoved } = notificationsSlice.actions;
export const notificationsReducer = notificationsSlice.reducer;
