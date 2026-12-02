import type { Plan } from './design-modes';

export const billingPlans = [
  { plan: 'standard', monthly: { amount: 333, price: 'price_1UVsYwC3Xvb52V8U65jw4t2o' }, yearly: { amount: 3333, price: 'price_1UVsYwC3Xvb52V8UgUZJ09N2' } },
  { plan: 'vip', monthly: { amount: 777, price: 'price_1UVsgjC3Xvb52V8UJ48fy9lJ' }, yearly: { amount: 7777, price: 'price_1UVsjcC3Xvb52V8Ueqg8gdOk' } },
  { plan: 'b2b', monthly: { amount: 3580, price: 'price_1UVsmNC3Xvb52V8Upn90G0yZ' }, yearly: { amount: 38500, price: 'price_1UarYCC3Xvb52V8Ug8KAO2Pd' } },
  { plan: 'b2b-premium', monthly: { amount: 8888, price: 'price_1UVspKC3Xvb52V8UXi9Zufip' }, yearly: { amount: 88888, price: 'price_1UVveDC3Xvb52V8U7LV4qZKw' } },
] as const;
/** Retired prices that existing subscribers may still pay; they keep their plan but are never sold. */
const legacyPrices: Record<string, Plan> = { price_1UVveCC3Xvb52V8UjXmZNMrT: 'b2b' };
/** First-time Standard monthly subscribers get this many free days before the first charge. */
export const standardTrialDays = 30;
export const standardTrialPrice = 'price_1UVsYwC3Xvb52V8U65jw4t2o';
export type BillingPlan = typeof billingPlans[number]['plan'];
export function billingPrice(plan: BillingPlan, yearly: boolean) {
  const entry = billingPlans.find(p => p.plan === plan);
  return yearly ? entry?.yearly : entry?.monthly;
}
export function verifiedBillingPlan(price: string, status: string, paid: boolean): Plan {
  if (!paid) return 'free';
  // Trials are only ever offered on Standard monthly, so a trialing status grants nothing else.
  if (status === 'trialing') return price === standardTrialPrice ? 'standard' : 'free';
  if (status !== 'active') return 'free';
  return billingPlans.find(p => p.monthly.price === price || p.yearly?.price === price)?.plan ?? legacyPrices[price] ?? 'free';
}
export function unexpiredMembership(plan: unknown, customer: string | null, until: string | null, now = Date.now()): unknown {
  return customer && (!until || Date.parse(until) <= now) ? 'free' : plan;
}