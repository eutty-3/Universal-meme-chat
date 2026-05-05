import React, { createContext, useState, useContext, useEffect } from 'react';
import { themes } from '../utils/themes';

const ThemeContext = createContext();

export const useTheme = () => useContext(ThemeContext);

export const ThemeProvider = ({ children }) => {
  const [currentTheme, setCurrentTheme] = useState('whatsapp');
  const [darkMode, setDarkMode] = useState(false);
  const [customThemes, setCustomThemes] = useState([]);

  useEffect(() => {
    const savedDarkMode = localStorage.getItem('darkMode') === 'true';
    setDarkMode(savedDarkMode);
    
    const savedCustomThemes = localStorage.getItem('customThemes');
    if (savedCustomThemes) {
      setCustomThemes(JSON.parse(savedCustomThemes));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('darkMode', darkMode);
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode(!darkMode);

  const addCustomTheme = (theme) => {
    const newTheme = {
      id: `custom-${Date.now()}`,
      ...theme,
    };
    setCustomThemes([...customThemes, newTheme]);
    localStorage.setItem('customThemes', JSON.stringify([...customThemes, newTheme]));
  };

  const getAllThemes = () => {
    return [...Object.values(themes), ...customThemes];
  };

  return (
    <ThemeContext.Provider value={{
      currentTheme,
      setCurrentTheme,
      darkMode,
      toggleDarkMode,
      customThemes,
      addCustomTheme,
      getAllThemes,
      themes: getAllThemes(),
    }}>
      {children}
    </ThemeContext.Provider>
  );
};