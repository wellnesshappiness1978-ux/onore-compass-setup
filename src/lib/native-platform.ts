import { Capacitor } from "@capacitor/core";

/** True only inside the iOS/Android Capacitor shell; always false in web browsers and during SSR. */
export function isNativeApp(): boolean {
  if (typeof window === "undefined") return false;
  try { return Capacitor.isNativePlatform(); } catch { return false; }
}
