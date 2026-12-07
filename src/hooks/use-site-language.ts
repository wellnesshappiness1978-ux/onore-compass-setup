import { useEffect, useState } from "react";
import type { Language } from "@/lib/translations";
import { isLanguage, LANGUAGE_EVENT, LANGUAGE_STORAGE_KEY, readPreferredLanguage, savePreferredLanguage } from "@/lib/language-preference";

/** Shared language state for public pages: URL ?lang, saved choice, browser detection, cross-tab sync. */
export function useSiteLanguage(): [Language, (language: Language) => void] {
  const [language, setLanguage] = useState<Language>("ja");
  useEffect(() => {
    setLanguage(readPreferredLanguage());
    const onEvent = (event: Event) => { const value = (event as CustomEvent).detail; if (isLanguage(value)) setLanguage(value); };
    const onStorage = (event: StorageEvent) => { if (event.key === LANGUAGE_STORAGE_KEY && isLanguage(event.newValue)) setLanguage(event.newValue); };
    window.addEventListener(LANGUAGE_EVENT, onEvent);
    window.addEventListener("storage", onStorage);
    return () => { window.removeEventListener(LANGUAGE_EVENT, onEvent); window.removeEventListener("storage", onStorage); };
  }, []);
  return [language, (next) => { setLanguage(next); savePreferredLanguage(next); }];
}
