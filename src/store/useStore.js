import { useState } from 'react';

// Minimal useStore hook to satisfy HomeScreen imports.
export const useStore = () => {
  const [language, setLanguageState] = useState('en');

  const setLanguage = (lang) => setLanguageState(lang);

  return {
    user: { name: 'Guest' },
    notifications: [],
    unreadNotifications: 0,
    setLanguage,
    language,
  };
};

export default useStore;
