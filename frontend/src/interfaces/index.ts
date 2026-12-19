export type { Language, Translations } from './i18n';
export type { User, UserDetailsResponse, UserListItem } from './user';

export type Theme = 'light' | 'dark';

export interface ThemeContextValue {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
}
