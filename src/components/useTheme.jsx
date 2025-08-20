import { useEffect } from 'react';

export const useTheme = () => {
  const setTheme = (theme) => {
    document.querySelector('body').setAttribute('data-theme', theme);
    localStorage.setItem('selectedTheme', theme);
  };

  const getTheme = () => {
    return localStorage.getItem('selectedTheme') || 'light'; // default
  };

  // Load theme on initial load
  useEffect(() => {
    const savedTheme = getTheme();
    setTheme(savedTheme);
  }, []);

  return { setTheme, getTheme };
};