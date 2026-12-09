import { describe, expect, it } from 'vitest';
import { essenceChapterPlan, readingDepthDirectives } from './home-reading.server';
import { readingCacheKey } from '../reading-cache';

describe('home reading prompt', () => {
  it('assigns all six essence chapters to distinct lenses', () => {
    expect(Object.keys(essenceChapterPlan).sort()).toEqual(['gift', 'growth', 'inner', 'outward', 'relationships', 'resilience']);
    expect(new Set(Object.values(essenceChapterPlan)).size).toBe(6);
  });
  it('includes the hint blocks and chapter plan', () => {
    const text = readingDepthDirectives('[収束シグナル] x\n[表と内面のギャップ] y\n[焦点メモ] z');
    for (const k of ['[収束シグナル]', '[表と内面のギャップ]', '[焦点メモ]', 'essence.outward', 'essence.growth', 'internal_reasoning']) expect(text).toContain(k);
  });
  it('uses cache version v9', () => {
    expect(readingCacheKey('full', '2026-12-09', {})).toContain('full-precision-v9');
  });
});
