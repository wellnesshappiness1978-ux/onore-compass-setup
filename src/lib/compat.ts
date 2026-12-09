/** Small polyfills for older Android Chrome / WebView. Installed once, before app code runs; no-ops on current browsers. */
const define = (target: object, name: string, value: unknown) => {
  if (!(name in target)) Object.defineProperty(target, name, { value, writable: true, configurable: true });
};
define(Object, 'hasOwn', (o: object, k: PropertyKey) => Object.prototype.hasOwnProperty.call(o, k));
function at(this: ArrayLike<unknown>, n: number) { const i = Math.trunc(n) || 0; const k = i < 0 ? this.length + i : i; return k >= 0 && k < this.length ? this[k] : undefined; }
define(Array.prototype, 'at', at);
define(String.prototype, 'at', at);
define(String.prototype, 'replaceAll', function (this: string, search: string | RegExp, replacement: string) {
  if (search instanceof RegExp) return this.replace(search, replacement);
  return this.split(search).join(replacement);
});
const c = (globalThis as { crypto?: Crypto }).crypto;
if (c && typeof c.getRandomValues === 'function') define(c, 'randomUUID', () => {
  const b = c.getRandomValues(new Uint8Array(16)); b[6] = (b[6]! & 0x0f) | 0x40; b[8] = (b[8]! & 0x3f) | 0x80;
  const h = Array.from(b, v => v.toString(16).padStart(2, '0')).join('');
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`;
});
export {};
