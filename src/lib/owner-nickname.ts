import { useSyncExternalStore } from "react";

/**
 * The account owner's optional nickname is display-only. It lives outside UserProfile so it can
 * never reach calculations, AI inputs or reading cache keys (those keep using the real name).
 */
export const NICKNAME_KEY = "onore-nickname";
export const NICKNAME_MAX = 40;

export const normalizeNickname = (value: string) => Array.from(value.replace(/[\s　]+/g, " ").trim()).slice(0, NICKNAME_MAX).join("");

/** Nickname first, then the registered name; unchanged for owners without a nickname. */
export const ownerDisplayName = (owner: { nameKanji: string; nameRomaji: string }, nickname: string) =>
  normalizeNickname(nickname) || owner.nameKanji || owner.nameRomaji || "";

/** Names to hide on shared output: one-character nicknames are skipped so ordinary text is not broken. */
export const withNicknameHidden = (names: string[], nickname: string) => {
  const nick = normalizeNickname(nickname);
  return Array.from(nick).length >= 2 && !names.includes(nick) ? [...names, nick] : names;
};

/** Names printed on a shared card when names are shown: the owner's nickname replaces the owner's registered name. */
export const shownShareNames = (names: string[], owner: { nameKanji: string; nameRomaji: string } | null | undefined, nickname: string) => {
  const nick = normalizeNickname(nickname);
  if (!nick || !owner) return names;
  const own = [owner.nameKanji, owner.nameRomaji].filter(Boolean);
  return [...new Set(names.map((name) => (own.includes(name) ? nick : name)))];
};

const listeners = new Set<() => void>();
const read = () => { try { return normalizeNickname(window.localStorage.getItem(NICKNAME_KEY) ?? ""); } catch { return ""; } };
const subscribe = (notify: () => void) => {
  const onStorage = (event: StorageEvent) => { if (event.key === NICKNAME_KEY || event.key === null) notify(); };
  listeners.add(notify);
  window.addEventListener("storage", onStorage);
  return () => { listeners.delete(notify); window.removeEventListener("storage", onStorage); };
};

/** Device copy; signed-in owners also keep it in their private profile row. */
export function setOwnerNickname(value: string) {
  const next = normalizeNickname(value);
  try { if (next) window.localStorage.setItem(NICKNAME_KEY, next); else window.localStorage.removeItem(NICKNAME_KEY); } catch { /* ignore */ }
  listeners.forEach((notify) => notify());
}

export function useOwnerNickname() {
  return useSyncExternalStore(subscribe, read, () => "");
}
