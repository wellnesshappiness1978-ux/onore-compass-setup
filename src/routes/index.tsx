import { useEffect, useRef } from 'react';
import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowDown, ArrowUpRight, Check, Compass, Fingerprint, Layers3, MessageCircle, Orbit, Play, Sparkles, Users, Utensils } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

import { APP_STORE_URL } from '@/lib/store-links';
import { billingPlans } from '@/lib/billing-plans';
import { getPlanConsultationLimit } from '@/lib/plan-usage';
import cover from '@/assets/lp-compass-universe.jpg';
import logoAsset from '@/assets/agolmen-v10-compass-final.png.asset.json';
const logo = logoAsset.url;
import mandala from '@/assets/mandala-lp-display.webp';
import food from '@/assets/dish-bamboo-rice.jpg';
import './lp.css';
import LanguageSelector from '@/components/LanguageSelector';
import { useSiteLanguage } from '@/hooks/use-site-language';
import { siteCopy, type SiteCopy } from '@/lib/site-copy';
import { funnelCopy } from '@/lib/lp-funnel-copy';

const title = 'アゴルメンの羅針盤 | 17占術統合とAI解析で本来の自分を知る';
const shareTitle = 'アゴルメンの羅針盤｜17占術×最新AIの自己理解・開運コンパス';
const shareDescription = '西洋占星術・四柱推命・動物占い・姓名判断など17の占術とAIを統合解析。あなたの本質と今日とるべき行動を導き出します。';
const description = '17の多層統合占術とAI解析で、強み・注意点・日々の行動を読み解くアゴルメンの羅針盤。出生情報に基づく曼荼羅アート、毎日の天体バイオリズム、夜のAI相談室で、自分を知り今日を整えるための指針を届けます。';
export const Route = createFileRoute('/')({
  head: () => ({ meta: [{ title }, { name: 'description', content: description }, { property: 'og:title', content: shareTitle }, { property: 'og:description', content: shareDescription }, { property: 'og:type', content: 'website' }, { property: 'og:url', content: 'https://agolmen-compass.com/' }, { name: 'twitter:card', content: 'summary_large_image' }, { name: 'twitter:title', content: shareTitle }, { name: 'twitter:description', content: shareDescription }, { name: 'theme-color', content: '#0B0B0E' }], links: [{ rel: 'canonical', href: 'https://agolmen-compass.com/' }] }),
  component: OfficialLandingPage,
});

function StoreButtons({ c }: { c: SiteCopy["store"] }) {
  const appleMark = <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.4 3.3c.8-1 1.2-2.1 1.1-3.3-1.2.1-2.5.8-3.3 1.7-.7.8-1.3 2-1.2 3.2 1.3.1 2.6-.6 3.4-1.6ZM20.6 17.7c-.5 1.2-.8 1.7-1.5 2.7-1 1.5-2.4 3.3-4.1 3.3-1.5 0-1.9-1-3.9-1-2 0-2.4 1-3.9 1-1.7 0-3-1.6-4-3.1C.5 16.5-.2 11.1 1.5 8.3c1.2-2 3.1-3.1 5-3.1 1.6 0 2.7 1 4 1 1.3 0 2.3-1 4.1-1 1.5 0 3.1.8 4.3 2.2-3.8 2.1-3.2 7.7 1.7 10.3Z"/></svg>;
  const appStoreLive = APP_STORE_URL.length > 0;
  return <><div className="lp-stores">{appStoreLive ? <Button asChild variant="outline" className="lp-store"><a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer" aria-label={c.open}>{appleMark}<span><small>Download on the</small><b>App Store</b></span></a></Button> : <Button type="button" variant="outline" className="lp-store" aria-label={`App Store（${c.soon}）`} onClick={() => toast.info(c.notice)}>{appleMark}<span><small>{c.soon}</small><b>App Store</b></span></Button>}<Button type="button" variant="outline" className="lp-store" aria-label={`Google Play（${c.soon}）`} onClick={() => toast.info(c.notice)}><Play aria-hidden="true"/><span><small>{c.soon}</small><b>Google Play</b></span></Button></div><p className="lp-release">{appStoreLive ? c.android : c.both}</p></>;
}

function OfficialLandingPage() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = root.current;
    if (!element || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    element.classList.add('lp-motion');
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('lp-visible'); observer.unobserve(entry.target); } }), { threshold: .08 });
    element.querySelectorAll('.lp-reveal').forEach(item => observer.observe(item));
    return () => { observer.disconnect(); element.classList.remove('lp-motion'); };
  }, []);
  const [language, setLanguage] = useSiteLanguage();
  const c = siteCopy[language];
  const f = funnelCopy[language];
  const prices = { free: 0, standard: billingPlans.find(p => p.plan === 'standard')?.monthly.amount ?? 333, vip: billingPlans.find(p => p.plan === 'vip')?.monthly.amount ?? 777 };
  const planCopy = c.pricing.plans({ free: getPlanConsultationLimit('free'), standard: getPlanConsultationLimit('standard'), vip: getPlanConsultationLimit('vip') });
  const plans = planCopy.map((copy, index) => { const id = (['free', 'standard', 'vip'] as const)[index] ?? 'free'; return { id, english: id.toUpperCase(), price: prices[id], ...copy }; });
  const lines = (items: string[]) => items.map((line, index) => <span key={index}>{index > 0 && <br/>}{line}</span>);
  return <div ref={root} className="official-lp relative" lang={language}>
    <header className="lp-header"><div className="lp-container lp-header-inner"><a href="#" className="lp-brand"><img src={logo} width={42} height={42} alt=""/>{c.brand}</a><nav aria-label={c.nav.aria} className="lp-nav"><a className="lp-nav-detail" href="#concept">{c.nav.concept}</a><a className="lp-nav-detail" href="#features">{c.nav.features}</a><a className="lp-nav-detail" href="#pricing">{c.nav.pricing}</a><Button asChild variant="outline" className="lp-header-cta"><Link to="/app">{c.nav.cta} <ArrowUpRight/></Link></Button><Button asChild variant="outline" className="lp-store"><Link to="/try">{c.nav.try}</Link></Button><LanguageSelector inline language={language} onChange={setLanguage} /></nav></div></header>
    <main>
      <section className="lp-hero"><img className="lp-hero-image" src={cover} width={1920} height={1088} alt={c.hero.alt} fetchPriority="high"/><div className="lp-container"><p className="lp-eyebrow">{c.hero.eyebrow}</p><h1>{c.hero.h1[0]}<br/>{c.hero.h1[1]}</h1><h2 className="lp-catch">{c.hero.catch[0]}{language === 'ja' && <br/>}<em>{c.hero.catch[1]}</em>{c.hero.catch[2]}</h2><div className="lp-cta-pair"><Button asChild className="lp-experience"><Link to="/app"><span>{f.primary}<small>{f.primarySub}</small></span><ArrowUpRight/></Link></Button><Link to="/purchase" className="lp-trial-link"><Sparkles aria-hidden="true"/><span>{f.secondary}<small>{f.secondarySub}</small></span><ArrowUpRight aria-hidden="true"/></Link></div><p className="lp-hero-copy">{c.hero.copy}</p><div className="lp-campaign"><span className="lp-campaign-tag"><Sparkles aria-hidden="true"/>{f.badgeTag}</span><p className="lp-campaign-text">{f.badge}</p><p className="lp-campaign-note">{f.reassure}</p></div><div className="lp-stores-minor"><p className="lp-stores-label">{f.storeLabel}</p><StoreButtons c={c.store}/></div><a className="lp-scroll" href="#concept">{c.hero.scroll} <ArrowDown size={14}/></a></div></section>
      <section className="lp-steps" aria-labelledby="lp-steps-title"><div className="lp-container"><h2 id="lp-steps-title" className="lp-steps-title">{f.stepsTitle}</h2><ol className="lp-steps-list">{f.steps.map(([name, body], i) => <li key={name}><span className="lp-step-no">STEP {i + 1}</span><h3>{name}</h3><p>{body}</p></li>)}</ol><div className="lp-steps-cta"><Button asChild className="lp-experience"><Link to="/try">{f.stepsTry} <ArrowUpRight/></Link></Button><Button asChild variant="outline" className="lp-cta-sub"><Link to="/purchase">{f.stepsTrial} <ArrowUpRight/></Link></Button></div></div></section>
      <section id="concept" className="lp-section lp-concept"><div className="lp-container lp-reveal"><p className="lp-eyebrow">CONCEPT</p><h2 className="lp-section-title">{c.concept.title}</h2><p className="lp-body">{lines(c.concept.body)}</p><div className="lp-methods">{c.concept.methods.map(m => <span key={m}>{m}</span>)}</div><p className="lp-caption">{c.concept.caption}</p></div></section>
      <section id="features" className="lp-section"><div className="lp-container lp-reveal"><div className="lp-feature-head"><div className="lp-feature-number">01<small>INTEGRATED WISDOM</small></div><div><h2 className="lp-section-title">{c.f1.title}</h2><p className="lp-body">{lines(c.f1.body)}</p></div></div><div className="lp-feature-cards">{c.f1.cards.map((card, index) => { const Icon = [Fingerprint, Layers3, Compass][index] ?? Compass; return <article key={card.name} className="lp-card"><Icon className="lp-card-icon"/><h3>{card.name}</h3><p>{card.body}</p></article>; })}</div></div></section>
      <section className="lp-section"><div className="lp-container lp-split lp-reveal"><div><p className="lp-eyebrow">02 — PERSONAL MANDALA</p><h2 className="lp-section-title">{c.f2.title[0]}<br/>{c.f2.title[1]}</h2><p className="lp-body">{lines(c.f2.body)}</p><div className="lp-swatches" aria-label={c.f2.swatches}>{Array.from({ length: 7 }, (_, i) => <span key={i} className="lp-swatch"/>)}</div><p className="lp-caption">{c.f2.caption}</p></div><figure><img className="lp-art" src={mandala} loading="lazy" width={768} height={768} alt={c.f2.alt}/><figcaption className="lp-caption text-center">{c.f2.figcaption}</figcaption></figure></div></section>
      <section className="lp-section"><div className="lp-container lp-reveal"><div className="lp-feature-head"><div className="lp-feature-number">03<small>DAILY GUIDANCE</small></div><div><h2 className="lp-section-title">{c.f3.title}</h2><p className="lp-body">{lines(c.f3.body)}</p></div></div><div className="lp-daily"><figure><img className="lp-daily-art" src={food} loading="lazy" width={768} height={768} alt={c.f3.foodAlt}/><figcaption className="lp-caption">{c.f3.foodCaption}</figcaption></figure><div className="lp-daily-list">{c.f3.items.map((item, index) => { const Icon = [Orbit, Compass, Utensils][index] ?? Compass; return <div key={item.name}><h3><Icon/>{item.name}</h3><p>{item.body}</p></div>; })}</div></div></div></section>
      <section className="lp-section"><div className="lp-container lp-reveal"><div className="lp-feature-head"><div className="lp-feature-number">04<small>CONNECTED LIFE</small></div><div><h2 className="lp-section-title">{c.f4.title}</h2><p className="lp-body">{lines(c.f4.body)}</p></div></div><div className="lp-relationship"><div><MessageCircle size={30} strokeWidth={1}/><h3>{c.f4.c1.name}</h3><p className="lp-body">{c.f4.c1.body}</p><p className="lp-caption">{c.f4.c1.cap}</p></div><div><Users size={30} strokeWidth={1}/><h3>{c.f4.c2.name}</h3><p className="lp-body">{c.f4.c2.body}</p><p className="lp-caption">{c.f4.c2.cap}</p></div></div></div></section>
      <section id="pricing" className="lp-section"><div className="lp-container lp-reveal"><div className="lp-pricing-head"><p className="lp-eyebrow">MEMBERSHIP</p><h2 className="lp-section-title">{c.pricing.title}</h2><p className="lp-body mx-auto">{c.pricing.body}</p></div><div className="lp-feature-cards">{plans.map(plan => <article key={plan.id} className={`lp-card lp-price-card ${plan.id === 'vip' ? 'lp-vip' : ''}`}><div className="lp-plan-label">{plan.english}</div><h3>{plan.name}</h3><p>{plan.summary}</p><div className="lp-price">¥{plan.price.toLocaleString('ja-JP')} <small>{plan.id === 'free' ? c.pricing.free : c.pricing.perMonth}</small></div><ul>{plan.items.map(item => <li key={item}><Check/>{item}</li>)}</ul><Button asChild variant={plan.id === 'vip' ? 'default' : 'outline'} className="lp-plan-cta">{plan.id === 'free' ? <Link to="/app">{c.pricing.startFree} <ArrowUpRight/></Link> : <Link to="/purchase">{c.pricing.details} <ArrowUpRight/></Link>}</Button></article>)}</div><p className="lp-pricing-note">{c.pricing.note} <Link to="/purchase" className="text-primary underline underline-offset-4">{c.pricing.all}</Link></p></div></section>
    </main>
    <footer className="lp-footer"><div className="lp-container"><div className="lp-footer-top"><div><div className="lp-brand"><img src={logo} loading="lazy" width={42} height={42} alt=""/>{c.brand}</div><p className="lp-footer-contact">{c.footer.desk}<br/><a href="mailto:support@agolmen-compass.com">support@agolmen-compass.com</a></p></div><nav className="lp-footer-links" aria-label={c.footer.aria}><Link to="/support">{c.footer.contact}</Link><Link to="/terms">{c.footer.terms}</Link><Link to="/privacy">{c.footer.privacy}</Link></nav></div><div className="lp-footer-bottom"><span>© 2026 {c.brand}</span><span>{c.footer.disclaimer}</span></div></div></footer>
  </div>;
}