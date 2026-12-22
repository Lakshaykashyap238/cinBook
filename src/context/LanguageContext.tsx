
import {
  createContext,
  useContext,
  type ReactNode,
} from "react";

import {
  translations,
  type Language,
  type TranslationKey,
} from "../translations/translations";

interface LanguageContextType {
  language: Language;
  t: (key: TranslationKey) => string;
  changeLanguage: (language: Language) => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined
);

interface LanguageProviderProps {
  language: string;
  onLanguageChange: (language: Language) => void;
  children: ReactNode;
}

export function LanguageProvider({
  language,
  onLanguageChange,
  children,
}: LanguageProviderProps) {
  const activeLanguage: Language =
    language.toLowerCase() === "hindi" ||
    language === "हिंदी"
      ? "Hindi"
      : "English";

  const t = (key: TranslationKey) =>
    translations[activeLanguage][key];

  return (
    <LanguageContext.Provider
      value={{
        language: activeLanguage,
        t,
        changeLanguage: onLanguageChange,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error(
      "useLanguage must be used inside LanguageProvider"
    );
  }

  return context;
}
