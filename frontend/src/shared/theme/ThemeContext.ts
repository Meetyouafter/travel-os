import type { ThemeContextValue } from '@interfaces';
import { createContext } from 'react';

export const ThemeContext = createContext<ThemeContextValue | null>(null);
