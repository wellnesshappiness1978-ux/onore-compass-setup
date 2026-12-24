import { describe, expect, it } from 'vitest';
import { readingEvidenceCopy } from './reading-evidence-copy';
import { evidenceTraits, evidenceMethods, evidenceGaps } from './reading-evidence';
const languages = ['ja', 'en', 'zh-CN', 'zh-TW', 'ko', 'es', 'fr'] as const;
const strings = (x: unknown): string[] => typeof x === 'string' ? [x] : Object.values(x as Record<string, unknown>).flatMap(strings);
describe('seven-language evidence copy', () => {
  it.each(languages)('%s includes every heading, source, trait, contrast and action without fallback', language => {
    const t = readingEvidenceCopy[language];
    expect(Object.keys(t).sort()).toEqual(Object.keys(readingEvidenceCopy.ja).sort());
    expect(Object.keys(t.traits)).toEqual([...evidenceTraits]);
    expect(Object.keys(t.methods)).toEqual([...evidenceMethods]);
    expect(Object.keys(t.gaps)).toEqual([...evidenceGaps]);
    expect(strings(t).every(x => x.trim().length > 0)).toBe(true);
    if (language !== 'ja') expect(strings(t).join(' ')).not.toMatch(/[ぁ-ゖァ-ヺ]/);
    expect(strings(t).join(' ')).not.toMatch(/必ず成功|運命です|治療|投資すべき|参考値に|として描かれます|という象徴で|たとえば|のように/);
  });
});
