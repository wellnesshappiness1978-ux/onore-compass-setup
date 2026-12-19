/** Primary public address (custom domain). */
export const PRIMARY_SITE_URL = 'https://agolmen-compass.com';
/** Address the visitor is actually on (custom domain, Lovable URL or preview), so links and sign-in returns never cross domains. */
export function currentSiteUrl(): string {
  if (typeof window !== 'undefined' && /^https?:/.test(window.location.origin)) return window.location.origin;
  return PRIMARY_SITE_URL;
}
