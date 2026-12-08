import { createContext } from 'react';

export const ThemeContext = createContext({
  state: { darkMode: false },
  dispatch: () => {},
});
