import { expect, it } from 'vitest';
import { billingCopy } from './billing-copy';
import { billingPlans } from './billing-plans';
import type { Language } from './translations';

const languages: Language[] = ['ja', 'en', 'zh-CN', 'zh-TW', 'ko', 'es', 'fr'];

it('states the 30-day trial promise in the exact Japanese campaign wording', () => {
  expect(billingCopy.ja.trialBanner).toBe(
    '今なら初回30日間無料トライアル実施中！30日以内に解約すれば料金はかかりません。まずは0円で17占術の全機能をお試しください',
  );
});

it('labels the standard-plan button with the free-trial call to action at the shared price', () => {
  const standard = billingPlans.find(p => p.plan === 'standard');
  expect(standard?.monthly.amount).toBe(333);
  expect(billingCopy.ja.trialCta(standard?.monthly.amount ?? 0)).toBe('30日間無料で体験する（月額333円）');
});

it('carries the trial wording in every supported language', () => {
  for (const language of languages) {
    expect(billingCopy[language].trialBanner.length).toBeGreaterThan(0);
    expect(billingCopy[language].trialCta(333)).toContain('30');
    expect(billingCopy[language].trialCta(333)).toContain('333');
  }
});
