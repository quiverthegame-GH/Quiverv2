
import React, { createContext, useState, useContext, ReactNode, useMemo } from 'react';
import { translations } from './translations';

export type Language = 'en' | 'es' | 'fr' | 'de';

interface LanguageContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: string, options?: { [key: string]: string }) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Helper to access nested keys like 'categories.History'
const getNestedTranslation = (language: Language, key: string): string | undefined => {
    const langTranslations = translations[language] as any;
    return key.split('.').reduce((obj, k) => (obj ? obj[k] : undefined), langTranslations);
}

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>('en');

  const t = useMemo(() => (key: string): string => {
    return getNestedTranslation(language, key) || key;
  }, [language]);

  const value = {
    language,
    setLanguage,
    t,
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useTranslations = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useTranslations must be used within a LanguageProvider');
  }
  return context;
};