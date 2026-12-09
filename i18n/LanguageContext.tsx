"use client";

import React, { createContext, useContext, useEffect, useSyncExternalStore } from "react";
import en from "./en.json";
import ku from "./ku.json";
import ar from "./ar.json";

export type Language = "en" | "ku" | "ar";

export type Translations = typeof en & {
  career: typeof en.career & {
    jobs: Record<string, { title?: string; summary?: string }>;
    jobTypes: Record<string, string>;
    workModes: Record<string, string>;
    locations: Record<string, string>;
  };
};

const dictionaries: Record<Language, Translations> = {
  en: en as Translations,
  ku: ku as Translations,
  ar: ar as Translations,
};

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  dir: "ltr" | "rtl";
  isRtl: boolean;
  t: Translations;
}

const STORAGE_KEY = "jasmine-lang";
const LANG_CHANGE_EVENT = "jasmine-lang-change";

function subscribeLanguage(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(LANG_CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(LANG_CHANGE_EVENT, callback);
  };
}

function getLanguageSnapshot(): Language {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "ku" || saved === "ar" || saved === "en") return saved;
  } catch {
    // Ignore storage errors (e.g. private browsing restrictions)
  }
  return "ku";
}

function getServerLanguageSnapshot(): Language {
  return "ku";
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: "ku",
  setLang: () => {},
  dir: "rtl",
  isRtl: true,
  t: dictionaries.ku,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const lang = useSyncExternalStore(
    subscribeLanguage,
    getLanguageSnapshot,
    getServerLanguageSnapshot
  );

  useEffect(() => {
    const dir = lang === "en" ? "ltr" : "rtl";
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
  }, [lang]);

  const setLang = (next: Language) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage errors
    }
    window.dispatchEvent(new Event(LANG_CHANGE_EVENT));
  };

  const isRtl = lang === "ku" || lang === "ar";
  const dir = isRtl ? "rtl" : "ltr";

  return (
    <LanguageContext.Provider
      value={{
        lang,
        setLang,
        dir,
        isRtl,
        t: dictionaries[lang],
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
