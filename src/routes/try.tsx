import { useState } from 'react';
import { createFileRoute, Link } from '@tanstack/react-router';
import { Check, Lock, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { billingPlans } from '@/lib/billing-plans';
import { getPlanConsultationLimit, PLAN_COMPATIBILITY_LIMITS } from '@/lib/plan-usage';
import type { Plan } from '@/lib/design-modes';
import LanguageSelector from '@/components/LanguageSelector';
import { useSiteLanguage } from '@/hooks/use-site-language';
import { tryCopy } from '@/lib/try-copy';
import { funnelCopy } from '@/lib/lp-funnel-copy';

const title = 'プランお試し体験 | アゴルメンの羅針盤';
const description = '無料・スタンダード・VIP・ファミリーの各プランで見える画面と機能の違いを、サンプルで体験できます。';

export const Route = createFileRoute('/try')({
  head: () => ({ meta: [{ title }, { name: 'description', content: description }, { property: 'og:title', content: title }, { property: 'og:description', content: description }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary' }] }),
  component: TryItOut,
});

type TrialPlan = Plan;
export const TRIAL_PLANS: { id: TrialPlan }[] = [{ id: 'free' }, { id: 'standard' }, { id: 'vip' }, { id: 'b2b' }, { id: 'b2b-premium' }];

function TryItOut() {
  const [language, setLanguage] = useSiteLanguage();
  const c = tryCopy[language];
  const trial = funnelCopy[language];
  const [active, setActive] = useState<TrialPlan>('free');
  const plan = c.plans[active];
  const price = billingPlans.find(p => p.plan === active);
  const consult = getPlanConsultationLimit(active);
  const yen = (n: number) => `¥${n.toLocaleString('ja-JP')}`;
  return <main lang={language} className="min-h-screen bg-background px-4 pb-10 pt-[max(2.5rem,var(--safe-top))] text-foreground">
    <div className="mx-auto max-w-3xl">
      <div className="flex items-center justify-between gap-3"><Link to="/" className="min-w-0 text-sm text-primary">{c.back}</Link><LanguageSelector inline language={language} onChange={setLanguage} /></div>
      <p className="mt-6 text-xs tracking-[0.3em] text-primary">TRY IT OUT</p>
      <h1 className="mt-2 font-serif text-3xl text-primary sm:text-4xl">{c.title}</h1>
      <p className="mt-3 text-sm leading-7 text-muted-foreground">{c.intro}</p>
      <div role="tablist" aria-label={c.tablist} className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-5">
        {TRIAL_PLANS.map(p => <Button key={p.id} role="tab" aria-selected={p.id === active} variant={p.id === active ? 'default' : 'outline'} className={`h-auto min-h-11 whitespace-normal font-bold last:col-span-2 sm:last:col-span-1 ${p.id === active ? 'bg-primary text-primary-foreground opacity-100 hover:bg-primary' : ''}`} onClick={() => setActive(p.id)}>{c.plans[p.id].name}</Button>)}
      </div>
      <section role="tabpanel" aria-label={plan.name} className="mt-6 rounded-xl border border-primary/30 bg-card p-5 sm:p-7">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-serif text-2xl text-primary">{plan.name}</h2>
          <p className="text-sm text-muted-foreground">{price ? c.price(yen(price.monthly.amount), yen(price.yearly.amount)) : '¥0'}</p>
        </div>
        <p className="mt-1 text-sm text-foreground/80">{plan.catch}</p>
        <ul className="mt-5 grid gap-2 sm:grid-cols-2">{plan.features.map(f => <li key={f} className="flex gap-2 text-sm"><Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />{f}</li>)}</ul>
        <p className="mt-4 text-sm">{c.limits(Number.isFinite(consult) ? consult : null, PLAN_COMPATIBILITY_LIMITS[active])}</p>
        <h3 className="mt-6 flex items-center gap-2 font-serif text-lg text-primary"><Sparkles className="size-4" aria-hidden="true" />{c.sampleTitle}</h3>
        <div className="mt-3 space-y-3">{plan.sample.map(s => <article key={s.heading} className="rounded-lg border border-primary/25 bg-primary/5 p-4"><p className="text-xs text-primary">{s.heading}<span className="ml-2 text-muted-foreground">{c.sampleTag}</span></p><p className="mt-2 text-sm leading-7">{s.body}</p></article>)}</div>
        {active !== 'b2b-premium' && <p className="mt-4 flex items-center gap-2 text-xs text-muted-foreground"><Lock className="size-3.5" aria-hidden="true" />{c.lock}</p>}
      </section>
      <Link to="/purchase" data-trial-offer className="mt-6 block rounded-lg border border-primary/35 bg-primary/5 px-4 py-3 text-center">
        <span className="block text-sm font-semibold text-primary">{trial.secondary}</span>
        <span className="mt-1 block text-xs text-muted-foreground">{trial.secondarySub}</span>
      </Link>
      <div className="mt-4 flex flex-col gap-3 sm:flex-row">
        <Button asChild className="min-h-12 flex-1"><Link to="/app">{c.startFree}</Link></Button>
        <Button asChild variant="outline" className="min-h-12 flex-1"><Link to="/purchase">{c.purchase}</Link></Button>
      </div>
    </div>
  </main>;
}
