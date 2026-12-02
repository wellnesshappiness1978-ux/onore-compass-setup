import { describe, expect, it } from 'vitest';
import { APP_STORE_URL, GOOGLE_PLAY_URL, STORE_NOTICE } from './store-links';

describe('official store destinations', () => {
  it('links the App Store button to the official Apple ID 6833870471 page', () => {
    expect(APP_STORE_URL).toBe('https://apps.apple.com/jp/app/id6833870471');
  });

  it('keeps the Google Play button unpublished while its review is pending', () => {
    expect(GOOGLE_PLAY_URL).toBe('');
  });

  it('keeps the coming-soon notice for stores that are not live', () => {
    expect(STORE_NOTICE).toContain('近日公開予定');
  });
});
