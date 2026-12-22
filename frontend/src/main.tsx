import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { I18nextProvider } from 'react-i18next';
import { Provider } from 'react-redux';
import { RouterProvider } from 'react-router-dom';

import { router } from '@app/router';
import { store } from '@app/store';
import { i18n, i18nReady } from '@shared/i18n';
import { ThemeProvider } from '@shared/theme/ThemeProvider.tsx';
import { Notifications } from '@shared/ui/Notifications';

import '@shared/styles/index.scss';

const root = document.getElementById('root');

if (!root) {
  throw new Error('Root element #root was not found');
}

i18nReady.then(() => {
  createRoot(root).render(
    <StrictMode>
      <I18nextProvider i18n={i18n}>
        <Provider store={store}>
          <ThemeProvider>
            <RouterProvider router={router} />
            <Notifications />
          </ThemeProvider>
        </Provider>
      </I18nextProvider>
    </StrictMode>,
  );
});
