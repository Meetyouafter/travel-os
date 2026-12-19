import { DEFAULT_SETTINGS, SUPPORTED_LANGUAGES } from '@constants';
import type { Translations } from '@interfaces';
import { createInstance } from 'i18next';
import { initReactI18next } from 'react-i18next';

import { normalizeLanguage } from './language';
import en from './locales/en.json';
import ru from './locales/ru.json';

export const i18n = createInstance();

i18n.on('languageChanged', (value) => {
  const language = normalizeLanguage(value) ?? DEFAULT_SETTINGS.language;

  if (typeof document !== 'undefined') {
    document.documentElement.lang = language;
    document.title = i18n.t('common.appName');
  }
});

export const i18nReady = i18n.use(initReactI18next).init({
  resources: {
    ru: { translation: ru },
    en: { translation: en satisfies Translations },
  },
  // TODO
  lng: 'ru',
  // lng: getInitialLanguage(),
  fallbackLng: DEFAULT_SETTINGS.language,
  supportedLngs: [...SUPPORTED_LANGUAGES],
  load: 'languageOnly',
  initAsync: false,
  interpolation: { escapeValue: false },
  react: { useSuspense: false },
});
