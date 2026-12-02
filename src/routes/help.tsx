import { createFileRoute, Link } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
import HelpFAQ from '@/components/HelpFAQ';
import { storedLanguage, supportCopy } from '@/lib/support-copy';
import type { Language } from '@/lib/translations';
import { Button } from '@/components/ui/button';
const title = 'ヘルプ・よくある質問 | アゴルメンの羅針盤';
const description = 'アゴルメンの羅針盤のヘルプ。17占術統合のAI診断、曼荼羅アート、天体バイオリズム、夜のAI相談室の利用に関する疑問や、アカウント・料金プラン・決済・解約について、よくある質問とサポート窓口をご案内します。';
const headings: Record<Language, string> = {
  ja: 'よくある質問とサポート',
  en: 'Frequently asked questions and support',
  'zh-CN': '常见问题与支持',
  'zh-TW': '常見問題與支援',
  ko: '자주 묻는 질문과 지원',
  es: 'Preguntas frecuentes y soporte',
  fr: 'Questions fréquentes et assistance',
};
export const Route = createFileRoute('/help')({
  head: () => ({
    meta: [{ title }, { name: 'description', content: description }, { property: 'og:title', content: title }, { property: 'og:description', content: description }, { property: 'og:type', content: 'website' }, { property: 'og:url', content: 'https://agolmen-compass.com/help' }, { name: 'twitter:card', content: 'summary' }, { name: 'twitter:title', content: title }, { name: 'twitter:description', content: description }],
    links: [{ rel: 'canonical', href: 'https://agolmen-compass.com/help' }],
  }),
  component: HelpPage,
});
function HelpPage(){const [language,setLanguage]=useState<Language>('ja');useEffect(()=>setLanguage(storedLanguage()),[]);return <main className="mx-auto max-w-3xl px-5 pb-12 pt-[max(3rem,var(--safe-top))]"><h1 className="mb-6 break-words font-serif text-2xl text-primary sm:text-3xl">{headings[language]}</h1><Button asChild variant="ghost"><Link to="/app">{supportCopy[language].back}</Link></Button><div className="mt-6"><HelpFAQ language={language}/></div><Button asChild variant="outline" className="mt-6"><Link to="/support">{supportCopy[language].title}</Link></Button></main>;}