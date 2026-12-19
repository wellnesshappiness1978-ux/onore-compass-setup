import { describe, expect, it } from 'vitest';
import { APP_SHARE_URL, shareCardFiles, shareCopyText, shareSummaryText, shareText, shareUi, snsIntentUrl, unlockedShareSections } from './share-content';

describe('share content contract', () => {
  const sections = [{ id: 'message', title: 'Message', text: 'Personal message' }, { id: 'dailyLucky', title: 'Lucky', text: 'Color' }, { id: 'shopping', title: 'Shopping', text: 'Shopping advice' }, { id: 'monthlyLucky', title: 'Monthly', text: 'Flower' }, { id: 'familyRoadmap', title: 'Family', text: 'All members' }];
  it('Free excludes locked shopping, monthly and Family readings', () => {
    expect(unlockedShareSections('free', sections).map(s => s.id)).toEqual(['message', 'dailyLucky']);
  });
  it('Standard includes shopping but not VIP monthly readings', () => {
    expect(unlockedShareSections('standard', sections).map(s => s.id)).toEqual(['message', 'dailyLucky', 'shopping']);
  });
  it('Family Premium exposes every available section', () => {
    expect(unlockedShareSections('b2b-premium', sections)).toEqual(sections);
  });
  it('selection exports only chosen items including the full message', () => {
    expect(shareText({ title: 'Today', names: [], lines: [], sections }, ['message'])).toBe('Today\n\nMessage\nPersonal message');
  });
  it('unlocked lucky items can be independently selected', () => {
    const items = [{ id: 'luckyColor', feature: 'dailyLucky' as const, title: 'Color', text: 'Blue' }, { id: 'food-1', feature: 'dailyLucky' as const, title: 'Food', text: 'Soup' }];
    expect(unlockedShareSections('free', items)).toEqual(items);
    expect(shareText({ title: 'Today', names: [], lines: [], sections: items }, ['luckyColor'])).not.toContain('Soup');
  });
  it('names embedded in private reading prose require opt-in', () => {
    expect(shareText({ title: '山田の診断', names: ['山田'], lines: ['山田の強み'] })).not.toContain('山田');
    expect(shareText({ title: '診断', names: ['山田'], lines: ['山田の強み'] }, undefined, true)).toContain('山田の強み');
  });
  it('full compatibility prose and final advice are never truncated', () => {
    const passage = '詳細相性解説'.repeat(1000);
    const exported = shareText({ title: '相性', names: ['private'], lines: [passage, '各占術のバランス', '最終アドバイス全文'] });
    expect(exported).toContain(passage);
    expect(exported).toContain('最終アドバイス全文');
    expect(exported).not.toContain('private');
  });
  it('app introduction uses the public access URL rather than a private art URL', () => {
    expect(APP_SHARE_URL).toBe('https://agolmen-compass.com');
    expect(shareText({ title: 'アゴルメンの羅針盤', names: [], lines: ['自分を知り、今日を整える。'], url: APP_SHARE_URL })).toContain(APP_SHARE_URL);
  });
});
import { packShareLines, shareSectionsOf, withLockedSections } from './share-content';
import { consultationSections } from './consultation-card';
import { dailyLimitFor, remainingUses } from '@/hooks/use-daily-usage';
describe('three-action share v2', () => {
  it('short items share one page and nothing is dropped', () => {
    expect(packShareLines([['a'], ['b'], ['c']], 17)).toEqual([['a', '', 'b', '', 'c']]);
  });
  it('a block that does not fit starts a new page; oversize blocks continue', () => {
    const pages = packShareLines([['a', 'b'], Array.from({ length: 20 }, (_, i) => `x${i}`)], 17);
    expect(pages.flat().filter(Boolean)).toHaveLength(22);
    expect(pages.every(p => p.length <= 17)).toBe(true);
  });
  it('locked plan items are listed but marked locked', () => {
    const out = withLockedSections([{ id: 'message', title: 'M', text: 'x' }], [{ id: 'shopping', title: 'S', open: false }, { id: 'dailyLucky', title: 'L', open: true }]);
    expect(out.map(s => [s.id, Boolean(s.locked)])).toEqual([['message', false], ['shopping', true]]);
  });
  it('single-text readings become paragraph items', () => {
    expect(shareSectionsOf({ lines: ['one\n\ntwo'] }).map(s => s.text)).toEqual(['one', 'two']);
  });
  it('consultation answers split into all four sections without truncation or names', () => {
    const long = '深'.repeat(900);
    const s = consultationSections(`### ① 要約\n山田さんへ\n### ② 深層\n${long}\n### ③ 行動\nA\n### ④ 言葉\nB`, ['山田']);
    expect(s).toHaveLength(4);
    expect(s[1]?.text).toBe(long);
    expect(s[0]?.text).not.toContain('山田');
  });
  it('consultation remaining count follows each plan cap', () => {
    expect(remainingUses(dailyLimitFor('consultation', 'free'), 1)).toBe(0);
    expect(remainingUses(dailyLimitFor('consultation', 'standard'), 1)).toBe(2);
    expect(remainingUses(dailyLimitFor('consultation', 'vip'), 4)).toBe(6);
    expect(remainingUses(dailyLimitFor('consultation', 'b2b'), 0)).toBe(30);
    expect(remainingUses(dailyLimitFor('consultation', 'b2b-premium'), 99)).toBe(Infinity);
  });
});

import { stripSystemLines as strip } from './share-content';
describe('stripSystemLines', () => {
  it('removes browsing range and plan labels but keeps reading content', () => {
    expect(strip('閲覧できる期間：前後7日\n今日は東が吉方位です\nVIP会員以上でお楽しみいただけます\n無料会員')).toBe('今日は東が吉方位です');
  });
});

describe('reading share hands over the card image and summary, never the landing page', () => {
  const file = (n: number) => new File(['x'], `card-${n}.png`, { type: 'image/png' });
  const sections = [{ id: 'a', title: '強み', text: '落ち着いた判断力がある山田さん' }, { id: 'b', title: '未解放', text: '', locked: true }];
  const data = { title: '山田さんの診断', names: ['山田'] };
  const nav = (accept: (files: File[]) => boolean, fail?: Error) => {
    const calls: { files?: File[]; text?: string; url?: string }[] = [];
    return { calls, canShare: (d: { files?: File[] }) => accept(d.files ?? []), share: async (d: { files?: File[]; text?: string }) => { calls.push(d); if (fail) throw fail; } };
  };
  it('passes every page with the summary and no URL', async () => {
    const n = nav(() => true);
    expect(await shareCardFiles(n, [file(1), file(2)], 1, 'summary')).toBe('all');
    expect(n.calls).toHaveLength(1);
    expect(n.calls[0]!.files).toHaveLength(2);
    expect(n.calls[0]!.text).toBe('summary');
    expect('url' in n.calls[0]!).toBe(false);
  });
  it('falls back to the displayed page when several files are refused', async () => {
    const n = nav(files => files.length === 1);
    expect(await shareCardFiles(n, [file(1), file(2)], 1, 'summary')).toBe('one');
    expect(n.calls[0]!.files!.map(f => f.name)).toEqual(['card-2.png']);
  });
  it('reports unsupported devices so the caller saves the image and copies the text', async () => {
    expect(await shareCardFiles({}, [file(1)], 0, 's')).toBe('unsupported');
    expect(await shareCardFiles(nav(() => false), [file(1)], 0, 's')).toBe('unsupported');
  });
  it('a cancelled share sheet is not a failure and is not retried', async () => {
    const n = nav(() => true, Object.assign(new Error('x'), { name: 'AbortError' }));
    expect(await shareCardFiles(n, [file(1), file(2)], 0, 's')).toBe('aborted');
    expect(n.calls).toHaveLength(1);
  });
  it('summary and copied text hide names by default, skip locked items and contain no link', () => {
    const summary = shareSummaryText(data, sections, false, '#アゴルメンの羅針盤');
    const copied = shareCopyText(data, sections, false);
    for (const text of [summary, copied]) { expect(text).not.toContain('山田'); expect(text).not.toContain('http'); expect(text).not.toContain('未解放'); expect(text).toContain('落ち着いた判断力'); }
    expect(summary).toContain('#アゴルメンの羅針盤');
    expect(shareCopyText(data, sections, true)).toContain('山田');
    expect(Array.from(shareSummaryText({ title: '診断', names: [] }, [{ id: 'l', title: '', text: 'あ'.repeat(900) }], false, '', 110)).length).toBeLessThanOrEqual(110);
  });
  it('desktop X and LINE intents carry text only', () => {
    for (const target of ['x', 'line'] as const) { const url = snsIntentUrl(target, '診断サマリー'); expect(url).toContain(encodeURIComponent('診断サマリー')); expect(url).not.toContain('url='); expect(url).not.toContain('agolmen-compass.com'); }
  });
  it('all seven languages label the copy button and fallback', () => {
    expect(shareUi.ja.copyText).toBe('診断テキストをコピー');
    for (const ui of Object.values(shareUi)) for (const key of ['copyText', 'textCopied', 'shareFallback', 'snsNote'] as const) expect(ui[key].trim()).not.toBe('');
    expect(Object.keys(shareUi)).toHaveLength(7);
  });
});
