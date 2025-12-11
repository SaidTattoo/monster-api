"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";

type Language = "es" | "en" | "it" | "fr";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Detectar idioma del navegador
const detectLanguage = (): Language => {
  if (typeof window === "undefined") return "es";
  
  const browserLang = navigator.language || (navigator as any).userLanguage;
  const langCode = browserLang.split("-")[0].toLowerCase();
  
  // Mapear códigos de idioma
  const supportedLanguages: Language[] = ["es", "en", "it", "fr"];
  if (supportedLanguages.includes(langCode as Language)) {
    return langCode as Language;
  }
  
  return "es"; // Por defecto español
};

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>("es");
  const [translations, setTranslations] = useState<Record<string, any>>({});

  // Cargar traducciones
  useEffect(() => {
    const loadTranslations = async () => {
      try {
        const lang = detectLanguage();
        setLanguageState(lang);
        
        // Cargar desde localStorage si existe
        const savedLang = localStorage.getItem("language") as Language | null;
        if (savedLang && ["es", "en", "it", "fr"].includes(savedLang)) {
          setLanguageState(savedLang);
        }

        const langToLoad = savedLang || lang;
        const translationsModule = await import(`../locales/${langToLoad}.json`);
        setTranslations(translationsModule.default);
      } catch (error) {
        console.error("Error loading translations:", error);
        // Fallback a español
        const fallback = await import(`../locales/es.json`);
        setTranslations(fallback.default);
      }
    };

    loadTranslations();
  }, []);

  // Recargar traducciones cuando cambia el idioma
  useEffect(() => {
    const loadLang = async () => {
      try {
        const translationsModule = await import(`../locales/${language}.json`);
        setTranslations(translationsModule.default);
        localStorage.setItem("language", language);
        
        // Actualizar el atributo lang del HTML
        if (typeof document !== "undefined") {
          document.documentElement.lang = language;
        }
      } catch (error) {
        console.error("Error loading translations:", error);
      }
    };

    if (language) {
      loadLang();
    }
  }, [language]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
  };

  // Función para obtener traducciones con notación de punto
  const t = (key: string): string => {
    const keys = key.split(".");
    let value: any = translations;
    
    for (const k of keys) {
      if (value && typeof value === "object" && k in value) {
        value = value[k];
      } else {
        return key; // Devolver la clave si no se encuentra
      }
    }
    
    return typeof value === "string" ? value : key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}

