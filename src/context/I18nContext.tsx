
import React, { createContext, useContext, useState, useEffect } from 'react';
import { Language, translations, getTranslation } from '../lib/i18n';

interface I18nContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: string) => string;
}

const I18nContext = createContext<I18nContextType | undefined>(undefined);

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Language>(
    (localStorage.getItem('preferred_lang') as Language) || 'English'
  );

  useEffect(() => {
    localStorage.setItem('preferred_lang', lang);
  }, [lang]);

  const t = (key: string) => getTranslation(key, lang);

  return (
    <I18nContext.Provider value={{ lang, setLang, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error('useI18n must be used within an I18nProvider');
  }
  return context;
}
