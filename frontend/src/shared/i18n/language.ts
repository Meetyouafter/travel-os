import { DEFAULT_SETTINGS } from '@shared/config';
import type { Language } from '@shared/interfaces';

export const normalizeLanguage = (value: string | null): Language | null => {
  const language = value?.toLowerCase().split('-')[0];
  return language === 'ru' || language === 'en' ? language : null;
};

export const getInitialLanguage = (savedLanguage?: string | null): Language => {
  const userLanguage = normalizeLanguage(savedLanguage ?? null);
  if (userLanguage) return userLanguage;

  if (typeof navigator !== 'undefined') {
    for (const language of navigator.languages) {
      const supportedLanguage = normalizeLanguage(language);
      if (supportedLanguage) return supportedLanguage;
    }
  }

  return DEFAULT_SETTINGS.language;
};
