import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { getMessage, type MessageKey } from '../../i18n/messages';
import { detectLanguageFromLocale } from '../../shared/lib/browser/locale';
import { readLanguage, writeLanguage } from '../../shared/lib/storage/preferencesStorage';
import type { Language } from '../../shared/types/language';

type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: MessageKey) => string;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

function getInitialLanguage(): Language {
  const stored = readLanguage();

  if (stored) {
    return stored;
  }

  if (typeof navigator === 'undefined') {
    return 'en';
  }

  return detectLanguageFromLocale(navigator.language);
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(getInitialLanguage);

  useEffect(() => {
    writeLanguage(language);
  }, [language]);

  const contextValue = useMemo<LanguageContextValue>(
    () => ({
      language,
      setLanguage,
      t: (key) => getMessage(language, key),
    }),
    [language],
  );

  return <LanguageContext.Provider value={contextValue}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error('useLanguage must be used inside LanguageProvider');
  }

  return context;
}
