import { describe, expect, it } from 'vitest';
import { TRIAL_PLANS } from './try';
import { tryCopy } from '@/lib/try-copy';
import { funnelCopy } from '@/lib/lp-funnel-copy';

const languages = ['ja', 'en', 'zh-CN', 'zh-TW', 'ko', 'es', 'fr'] as const;
describe('try-it-out preview', () => {
  it('shows the five plans in order, ending with Family Premium', () => {
    expect(TRIAL_PLANS.map(p => p.id)).toEqual(['free', 'standard', 'vip', 'b2b', 'b2b-premium']);
  });
  it('every language has complete copy for every tab', () => {
    for (const l of languages) for (const { id } of TRIAL_PLANS) {
      const plan = tryCopy[l].plans[id];
      expect(plan.name.trim(), `${l} ${id}`).not.toBe('');
      expect(plan.catch.trim()).not.toBe('');
      expect(plan.features).toHaveLength(4);
      expect(plan.sample.length).toBeGreaterThan(0);
      for (const s of plan.sample) { expect(s.heading.trim()).not.toBe(''); expect(s.body.trim()).not.toBe(''); }
    }
    expect(tryCopy.ja.plans['b2b-premium'].name).toBe('ファミリープレミアム');
  });
  it('the trial notice names the Standard plan and its price in every language', () => {
    expect(funnelCopy.ja.secondary).toBe('スタンダードプラン（月額¥333）初回30日間無料体験');
    for (const l of languages) { expect(funnelCopy[l].secondary).toContain('¥333'); expect(funnelCopy[l].secondary).toContain('30'); expect(funnelCopy[l].secondarySub.trim()).not.toBe(''); }
  });
});
