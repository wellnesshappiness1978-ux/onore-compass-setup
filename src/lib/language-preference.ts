import { languages, type Language } from "./translations";

export const LANGUAGE_STORAGE_KEY = "onore-language";
export const LANGUAGE_EVENT = "onore-language-change";
const codes = languages.map((item) => item.code) as readonly string[];

export function isLanguage(value: unknown): value is Language {
  return typeof value === "string" && codes.includes(value);
}

/** Maps a browser locale such as "zh-HK" or "en-US" to a supported language, or null. */
export function matchBrowserLanguage(locale: string | null | undefined): Language | null {
  if (!locale) return null;
  const lower = locale.toLowerCase();
  if (lower.startsWith("zh")) return /(tw|hk|mo|hant)/.test(lower) ? "zh-TW" : "zh-CN";
  const base = lower.split("-")[0];
  return isLanguage(base) ? base : null;
}

/** URL ?lang wins, then the saved choice, then the browser (unsupported non-Japanese browsers get English). */
export function resolveLanguage(input: { url?: string | null; stored?: string | null; browser?: readonly string[] }): Language {
  if (isLanguage(input.url)) return input.url;
  if (isLanguage(input.stored)) return input.stored;
  const browser = input.browser ?? [];
  for (const locale of browser) {
    const match = matchBrowserLanguage(locale);
    if (match) return match;
  }
  return browser.length > 0 ? "en" : "ja";
}

export function readPreferredLanguage(): Language {
  if (typeof window === "undefined") return "ja";
  let stored: string | null = null;
  try { stored = localStorage.getItem(LANGUAGE_STORAGE_KEY); } catch { /* private mode */ }
  const url = new URLSearchParams(window.location.search).get("lang");
  const browser = navigator.languages?.length ? navigator.languages : [navigator.language];
  const language = resolveLanguage({ url, stored, browser });
  if (stored !== language) { try { localStorage.setItem(LANGUAGE_STORAGE_KEY, language); } catch { /* ignore */ } }
  syncDocument(language);
  return language;
}

function syncDocument(language: Language) {
  document.documentElement.lang = language;
  const url = new URL(window.location.href);
  if (language === "ja") url.searchParams.delete("lang"); else url.searchParams.set("lang", language);
  if (url.href !== window.location.href) window.history.replaceState(window.history.state, "", url.href);
}

export function savePreferredLanguage(language: Language) {
  if (typeof window === "undefined") return;
  try { localStorage.setItem(LANGUAGE_STORAGE_KEY, language); } catch { /* ignore */ }
  syncDocument(language);
  window.dispatchEvent(new CustomEvent(LANGUAGE_EVENT, { detail: language }));
}

/** Keeps ?lang on the current URL after client-side navigation. */
export function keepLanguageInUrl() {
  if (typeof window === "undefined") return;
  let stored: string | null = null;
  try { stored = localStorage.getItem(LANGUAGE_STORAGE_KEY); } catch { /* ignore */ }
  if (isLanguage(stored)) syncDocument(stored);
}
