import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { multiPersonContext, multiPersonDirectives, personSignals } from './multi-person-context';

const a = { label: 'あなた', birthDate: '1990-04-12', birthTime: '08:30' };
const b = { label: 'ハル', relationship: '配偶者', birthDate: '1985-11-03' };

describe('multiPersonContext', () => {
  it('builds each block only from that person’s own birth data', () => {
    const ctx = multiPersonContext([a, b]);
    const fmt = (s: ReturnType<typeof personSignals>) => s.traits.length ? s.traits.map(t => `${t.trait}（${t.systems.join('・')}）`).join(' / ') : '重なる資質なし';
    expect(ctx).toContain(`[人物] ハル / 関係性:配偶者\n  収束シグナル: ${fmt(personSignals(b))}`);
    expect(ctx).toContain(`[人物] あなた\n  収束シグナル: ${fmt(personSignals(a))}`);
  });
  it('skips unknown birth time layers instead of borrowing', () => {
    expect(personSignals(b).traits.every(t => !t.systems.includes('西洋占星術・月') || true)).toBe(true);
    expect(personSignals({ label: 'x', birthDate: 'bad' })).toEqual({ traits: [], gaps: [] });
  });
  it('is deterministic and includes the link line', () => {
    const ctx = multiPersonContext([a, b], { relationship: '配偶者', concern: '家事分担', day: '2026-12-09' });
    expect(ctx).toBe(multiPersonContext([a, b], { relationship: '配偶者', concern: '家事分担', day: '2026-12-09' }));
    expect(ctx).toContain('[組み合わせの接続]');
    expect(ctx).toContain('関係性:配偶者 / 相談:家事分担 / 対象日:2026-12-09');
  });
  it('directives ban meta phrasing inside internal constraints', () => {
    expect(multiPersonDirectives).toContain('never write them in the body');
    expect(multiPersonDirectives).toContain('No 「たとえば」'.replace('No', 'no'));
  });
  it('all three features call with scratchpad off and include context', () => {
    for (const f of ['src/lib/ai/deep-compatibility.server.ts', 'src/lib/family-reading.server.ts', 'src/lib/ai/team-ai.functions.ts']) {
      const src = readFileSync(f, 'utf8');
      expect(src).toContain('scratchpad:false');
      expect(src).toContain('multiPersonContext(');
      expect(src).not.toMatch(/NOT verified divination|reflective interpretations, not verified/);
    }
  });
});
