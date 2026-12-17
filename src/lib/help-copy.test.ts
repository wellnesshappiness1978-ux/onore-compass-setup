import { describe, expect, it } from 'vitest';
import { helpCopy } from './help-copy';
import { readingCacheKey } from './reading-cache';

const languages = ['ja', 'en', 'zh-CN', 'zh-TW', 'ko', 'es', 'fr'] as const;

describe('help composer hint', () => {
  it('explains button and Ctrl+Enter sending in all seven languages', () => {
    expect(Object.keys(helpCopy).sort()).toEqual([...languages].sort());
    for (const language of languages) {
      const hint = helpCopy[language].sendHint;
      expect(hint.trim().length).toBeGreaterThan(8);
      expect(hint).toContain('Ctrl+');
    }
    expect(helpCopy.ja.sendHint).toContain('送信はボタン（PCは Ctrl+Enter）');
  });
});

describe('full reading saved-result version', () => {
  it('is carried inside the one key that device, sign-in restore and account sync all use', () => {
    const key = readingCacheKey('full', '2026-12-17', {}, 'owner');
    expect(key.startsWith('onore-reading:v1:')).toBe(true);
    expect(key).toContain('full-precision-v11');
    expect(key.startsWith('onore-reading-parts:')).toBe(false);
  });
});
