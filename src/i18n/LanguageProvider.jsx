import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import translations from './translations';

export const SUPPORTED_LANGUAGES = ['es', 'en'];
export const LANGUAGE_STORAGE_KEY = 'portfolio-language';

const getInitialLanguage = () => {
  // 1) Idioma guardado, 2) idioma del navegador, 3) español por defecto
  try {
    const saved = localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (SUPPORTED_LANGUAGES.includes(saved)) return saved;
  } catch {
    // localStorage no disponible (modo privado, etc.)
  }
  const browserLang = (navigator.language || '').slice(0, 2);
  return SUPPORTED_LANGUAGES.includes(browserLang) ? browserLang : 'es';
};

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(getInitialLanguage);

  useEffect(() => {
    document.documentElement.lang = language;
    try {
      localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    } catch {
      // ignorar si no se puede guardar
    }
  }, [language]);

  // t('a.b.c') → texto; si la clave no existe devuelve la clave (fácil de detectar)
  const t = useCallback((key) => {
    let value = translations[language];
    for (const k of key.split('.')) {
      value = value?.[k];
    }
    return value ?? key;
  }, [language]);

  const value = useMemo(() => ({ t, language, changeLanguage: setLanguage }), [t, language]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useTranslation() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useTranslation debe usarse dentro de <LanguageProvider>');
  return context;
}
