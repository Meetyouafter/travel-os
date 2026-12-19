import { createContext } from 'react';

import type { ThemeContextValue } from '@shared/interfaces';

export const ThemeContext = createContext<ThemeContextValue | null>(null);
