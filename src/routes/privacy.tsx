import { createFileRoute, Link } from "@tanstack/react-router";
import { legalContent, legalContentByLanguage } from "@/lib/legal-content";
import { LegalText } from "@/components/LegalFooter";
import { storedLanguage, supportCopy } from "@/lib/support-copy";
import { useEffect, useState } from "react";
import type { Language } from "@/lib/translations";

const entry = legalContent.privacy;
const title = `${entry.title} | アゴルメンの羅針盤`;
const description = "アゴルメンの羅針盤のプライバシーポリシー。17占術統合のAI診断、曼荼羅アート、天体バイオリズム、夜のAI相談室に関わる出生情報・アカウント情報・相談内容など、個人情報の取扱いと保護方針をご確認ください。";
export const Route = createFileRoute("/privacy")({
  head: () => ({ meta: [{ title }, { name: "description", content: description }, { property: "og:title", content: title }, { property: "og:description", content: description }, { property: "og:type", content: "website" }, { property: "og:url", content: "https://agolmen-compass.com/privacy" }, { name: "twitter:card", content: "summary" }, { name: "twitter:title", content: title }, { name: "twitter:description", content: description }], links: [{ rel: "canonical", href: "https://agolmen-compass.com/privacy" }] }),
  component: PrivacyPage,
});
function PrivacyPage() { const [language, setLanguage] = useState<Language>("ja"); useEffect(() => setLanguage(storedLanguage()), []); const content = legalContentByLanguage[language]; return <main className="mx-auto min-h-[65dvh] max-w-3xl px-5 pb-16 pt-[max(4rem,var(--safe-top))]"><Link to="/" className="text-sm text-primary underline">{supportCopy[language].back}</Link><h1 className="mb-8 mt-6 font-serif text-2xl text-primary">{content.privacy.title}</h1><LegalText kind="privacy" language={language} /></main>; }
