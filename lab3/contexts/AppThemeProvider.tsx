import React, { createContext, useState, useContext, ReactNode } from 'react';

export type ColorPalette = {
  mainBg: string;
  surface: string;
  primaryAccent: string;
  textMain: string;
  textMuted: string;
  success: string;
};

interface AppThemeContextType {
  darkMode: boolean;
  colors: ColorPalette;
  switchTheme: () => void;
}

const lightPalette: ColorPalette = {
  mainBg: '#F0F2F5',
  surface: '#FFFFFF',
  primaryAccent: '#FF3366',
  textMain: '#1A1A24',
  textMuted: '#9BA3AF',
  success: '#10B981',
};

const darkPalette: ColorPalette = {
  mainBg: '#0F172A',
  surface: '#1E293B',
  primaryAccent: '#06B6D4',
  textMain: '#F8FAFC',
  textMuted: '#64748B',
  success: '#34D399',
};

const AppThemeContext = createContext<AppThemeContextType | null>(null);

export const AppThemeProvider = ({ children }: { children: ReactNode }) => {
  const [darkMode, setDarkMode] = useState(true); 

  const switchTheme = () => setDarkMode(!darkMode);
  const colors = darkMode ? darkPalette : lightPalette;

  return (
    <AppThemeContext.Provider value={{ darkMode, colors, switchTheme }}>
      {children}
    </AppThemeContext.Provider>
  );
};

export const useAppColors = () => {
  const ctx = useContext(AppThemeContext);
  if (!ctx) throw new Error('useAppColors is out of Provider bounds');
  return ctx;
};