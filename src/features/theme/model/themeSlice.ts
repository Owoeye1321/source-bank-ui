import { createSlice } from '@reduxjs/toolkit';

const THEME_KEY = 'sb_theme';

function getInitialDarkMode(): boolean {
  try {
    const stored = localStorage.getItem(THEME_KEY);
    if (stored !== null) return stored === 'dark';
    return false;
  } catch {
    return false;
  }
}

function applyTheme(dark: boolean) {
  if (dark) {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }
}

const initialDark = getInitialDarkMode();
applyTheme(initialDark);

const themeSlice = createSlice({
  name: 'theme',
  initialState: { darkMode: initialDark },
  reducers: {
    toggleTheme(state) {
      state.darkMode = !state.darkMode;
      localStorage.setItem(THEME_KEY, state.darkMode ? 'dark' : 'light');
      applyTheme(state.darkMode);
    },
  },
});

export const { toggleTheme } = themeSlice.actions;
export default themeSlice.reducer;
