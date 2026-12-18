import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';

import { store } from './app/store';
import { router } from './router/router.tsx';
import { RouterProvider } from 'react-router-dom';
import './styles/index.scss';

const root = document.getElementById('root')

if (!root) {
  throw new Error('React cant recognize root')
}

createRoot(root).render(
  <StrictMode>
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  </StrictMode>,
);
