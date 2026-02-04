'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { Theme } from '@/types/poem';

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const THEME_STORAGE_KEY = 'lumina-theme';

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>('midnight');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const stored = localStorage.getItem(THEME_STORAGE_KEY) as Theme;
    const validThemes: Theme[] = [
      'midnight', 'paper', 'minimalist', 'dream', 
      'forest', 'sunset', 'ocean', 'lavender', 
      'autumn', 'rose', 'twilight', 'sage'
    ];
    if (stored && validThemes.includes(stored)) {
      setThemeState(stored);
    } else {
      // Set initial theme on mount
      document.documentElement.setAttribute('data-theme', 'midnight');
    }
  }, []);

  useEffect(() => {
    if (mounted) {
      document.documentElement.setAttribute('data-theme', theme);
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    }
  }, [theme, mounted]);

  const setTheme = (newTheme: Theme) => {
    setThemeState(newTheme);
  };

  // Always provide the context, even before mounting
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
