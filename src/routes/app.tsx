import { readPreferredLanguage, savePreferredLanguage } from '@/lib/language-preference';
import { useEffect, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useQueryClient } from "@tanstack/react-query";
import Onboarding, { type UserProfile } from "@/components/Onboarding";
import Dashboard from "@/components/Dashboard";
import { AgolmenLoading } from "@/components/AgolmenSpiral";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable";
import { readMyProfile, saveMyProfile } from "@/lib/profile-storage.functions";
import { normalizeNickname, setOwnerNickname } from "@/lib/owner-nickname";
import { profileStorageCopy } from "@/lib/profile-storage-copy";
import { clearReadingCaches } from "@/lib/reading-cache";
import { type Language } from "@/lib/translations";
import { useAccountSync } from '@/hooks/use-account-sync';

const pageTitles: Record<Language, string> = { ja: "アプリ | 17占術・曼荼羅・AI相談 | アゴルメンの羅針盤", en: "AGOLMEN'S COMPASS | 17 divination perspectives, mandala & AI advice", "zh-CN": "阿戈尔曼罗盘｜17种占术、曼荼罗与AI咨询", "zh-TW": "阿戈爾曼羅盤｜17種占術、曼荼羅與AI諮詢", ko: "아골멘의 나침반 | 17가지 점술·만다라·AI 상담", es: "La brújula de Agolmen | 17 perspectivas, mandala y consulta con IA", fr: "La boussole d’Agolmen | 17 perspectives, mandala et conseil IA" };

const description = "17占術を統合したAI診断で、自分の強みと選択の軸を確認。パーソナル曼荼羅アート、毎日の天体バイオリズム、夜のAI相談室を通じて、出生情報や目標に沿った自己探求を始められます。";

export const Route = createFileRoute("/app")({
  head: () => ({
    meta: [
      { title: pageTitles.ja },
      { name: "description", content: description },
      { property: "og:title", content: pageTitles.ja },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://agolmen-compass.com/app" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: pageTitles.ja },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: "https://agolmen-compass.com/app" }],
  }),
  component: Index,
});

const LOCAL_KEY = "onore-profile";
/** The display-only nickname is kept out of the profile object so reading inputs and cache keys never change. */
const splitNickname = (saved: (UserProfile & { nickname?: string }) | null): { profile: UserProfile | null; nickname: string } => {
  if (!saved) return { profile: null, nickname: "" };
  const { nickname = "", ...profile } = saved;
  return { profile, nickname };
};
const readLocal = (): UserProfile | null => {
  try { const raw = window.localStorage.getItem(LOCAL_KEY); return raw ? (JSON.parse(raw) as UserProfile) : null; } catch { return null; }
};
const writeLocal = (p: UserProfile | null) => {
  try { if (p) window.localStorage.setItem(LOCAL_KEY, JSON.stringify(p)); else window.localStorage.removeItem(LOCAL_KEY); } catch { /* ignore */ }
};

function Index() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [editing, setEditing] = useState(false);
  const [language, setLanguage] = useState<Language>("ja");
  useEffect(() => { setLanguage(readPreferredLanguage()); }, []);
  useEffect(()=>{const sync=(event:StorageEvent)=>{if(event.key==='onore-language' && event.newValue && ['ja','en','zh-TW','zh-CN','ko','es','fr'].includes(event.newValue))setLanguage(event.newValue as Language);};window.addEventListener('storage',sync);return()=>window.removeEventListener('storage',sync);},[]);
  const initialLanguageRender = useRef(true);
  useEffect(() => {
    if (initialLanguageRender.current) { initialLanguageRender.current = false; return; }
    document.documentElement.lang = language;
    document.title = pageTitles[language];
    savePreferredLanguage(language);
  }, [language]);
  const [userId, setUserId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const loadSequence = useRef(0);
  const loadedUser = useRef<string | null>(null);
  const queryClient = useQueryClient();
  const read = useServerFn(readMyProfile);
  const save = useServerFn(saveMyProfile);
  const copy = profileStorageCopy[language];
  useAccountSync(userId, async () => {
    const owner = loadedUser.current;
    if (!owner) return;
    try {
      const { profile: saved, nickname } = splitNickname(await read() as (UserProfile & { nickname?: string }) | null);
      if (loadedUser.current !== owner) return;
      writeLocal(saved);
      if (saved) setOwnerNickname(nickname);
      setProfile(current => JSON.stringify(current) === JSON.stringify(saved) ? current : saved);
    } catch { /* Retain the last successful profile while offline. */ }
  });

  useEffect(() => {
    let active = true;
    const load = async () => {
      const sequence = ++loadSequence.current;
      setLoading(true);
      const { data, error: authError } = await supabase.auth.getUser();
      if (!active || sequence !== loadSequence.current) return;
      if (authError || !data.user) {
        setUserId(null);
        setProfile(readLocal());
        setEditing(false);
        setLoading(false);
        return;
      }
      setUserId(data.user.id);
      setProfile(null);
      setEditing(false);
      try {
        const { profile: saved, nickname } = splitNickname((await read()) as (UserProfile & { nickname?: string }) | null);
        if (active && sequence === loadSequence.current) {
          const next = saved ?? readLocal();
          if (saved) { writeLocal(saved); setOwnerNickname(nickname); }
          loadedUser.current = data.user.id;
          setProfile(next); setError(null);
        }
      } catch {
        if (active && sequence === loadSequence.current) setError("load");
      } finally { if (active && sequence === loadSequence.current) setLoading(false); }
    };
    void load();
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === "SIGNED_IN" || event === "SIGNED_OUT" || event === "USER_UPDATED") {
        if (event === "SIGNED_OUT") { loadedUser.current = null; clearReadingCaches(); ++loadSequence.current; setProfile(null); setEditing(false); setUserId(null); setLoading(false); setError(null); }
        // SIGNED_IN is re-emitted when the browser tab regains focus; keep the mounted screens
        // (and every loaded reading) unless the signed-in person actually changed.
        else if (session?.user.id && session.user.id === loadedUser.current) return;
        else window.setTimeout(() => { if (active) void load(); }, 0);
      }
    });
    return () => { active = false; ++loadSequence.current; subscription.unsubscribe(); };
  }, [read]);

  const saveProfile = async (next: UserProfile, nickname?: string) => {
    if (userId) {
      const saved = await save({ data: nickname === undefined ? next : { ...next, nickname: normalizeNickname(nickname) } });
      next = { ...next, father: saved.father, mother: saved.mother };
    }
    if (nickname !== undefined) setOwnerNickname(nickname);
    writeLocal(next);
    setProfile(next);
    setEditing(false);
  };

  const signIn = async () => {
    setError(null);
    const result = await lovable.auth.signInWithOAuth("google", { redirect_uri: `${window.location.origin}/app` });
    if (result.error) setError("auth");
  };
  const signOut = async () => {
    ++loadSequence.current;
    await queryClient.cancelQueries();
    queryClient.clear();
    setProfile(null);
    setUserId(null);
    setEditing(false);
    writeLocal(null);
    setOwnerNickname("");
    clearReadingCaches();
    await supabase.auth.signOut();
  };

  return (
    <>
      {(!profile || editing) && <div className="relative z-50 mx-4 mb-4 pt-[var(--safe-top)]">
        <Button variant="outline" className="h-10 max-w-full border-primary/40 bg-background/85 px-3 text-xs text-primary backdrop-blur-md" onClick={userId ? signOut : signIn}>
          {userId ? copy.signOut : copy.signIn}
        </Button>
      </div>}
      {error && <div role="alert" className="app-alert fixed left-4 right-4 z-50 mx-auto max-w-sm border border-destructive bg-background p-3 text-sm text-destructive">{error === "load" ? copy.loadError : copy.saveError}</div>}
      {loading ? <AgolmenLoading label={copy.loading} /> : profile && !editing ? (
        <Dashboard
          profile={profile}
          onEdit={() => setEditing(true)}
          onProfileChange={saveProfile}
          language={language}
          onLanguageChange={setLanguage}
          signedIn={Boolean(userId)}
          accountControl={<Button variant="outline" className="min-h-11 w-full whitespace-normal" onClick={userId ? signOut : signIn}>{userId ? copy.signOut : copy.signIn}</Button>}
        />
      ) : (
        <Onboarding key={userId ?? "guest"} {...(profile ? { initialProfile: profile } : {})} onComplete={saveProfile} language={language} onLanguageChange={setLanguage} signedIn={Boolean(userId)} />
      )}
    </>
  );
}
