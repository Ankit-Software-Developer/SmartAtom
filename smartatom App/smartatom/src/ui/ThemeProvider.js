import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { makeTheme } from './theme';

const ThemeContext = createContext(null);
const KEY = 'SMARTATOM_THEME_MODE';

export function ThemeProvider({ children }) {
  const [mode, setMode] = useState('light');
  const [ready, setReady] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const saved = await AsyncStorage.getItem(KEY);
        if (saved === 'dark' || saved === 'light') setMode(saved);
      } finally {
        setReady(true);
      }
    })();
  }, []);

  const toggleMode = async () => {
    const next = mode === 'dark' ? 'light' : 'dark';
    setMode(next);
    await AsyncStorage.setItem(KEY, next);
  };

  const theme = useMemo(() => makeTheme(mode), [mode]);

  const value = useMemo(() => ({ theme, mode, setMode, toggleMode, ready }), [theme, mode, ready]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used inside ThemeProvider');
  return ctx;
}
