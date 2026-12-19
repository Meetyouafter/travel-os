import 'i18next';

import type { Translations } from '@shared/interfaces';

declare module 'i18next' {
  interface CustomTypeOptions {
    defaultNS: 'translation';
    resources: {
      translation: Translations;
    };
    strictKeyChecks: true;
  }
}
