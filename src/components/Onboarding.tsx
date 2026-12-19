import { useEffect, useState } from "react";
import LanguageSelector from "./LanguageSelector";
import BirthplaceFields from "./BirthplaceFields";
import ParentFields, { validParent, type ParentBirth } from "./ParentFields";
import { addressRegion, japaneseRegions } from "@/lib/birth-address";
import SiblingSelect from "./SiblingSelect";
import { ArrowRight, CalendarDays, Clock3, Compass, Droplets, MapPin, Network, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { translations, type Language } from "@/lib/translations";
import { profileTranslations } from "@/lib/profile-translations";
import { profileStorageCopy } from "@/lib/profile-storage-copy";
import { AgolmenLoading, AgolmenLogo } from "./AgolmenSpiral";
import { finalizePersonalName } from "@/lib/name-format";
import { profileUiCopy } from "@/lib/profile-ui-copy";
import { NICKNAME_MAX, normalizeNickname, useOwnerNickname } from "@/lib/owner-nickname";

export type UserProfile = {
  nameKanji: string;
  nameKana: string;
  nameRomaji: string;
  gender: "female" | "male" | "other" | "undisclosed";
  birthCity: string;
  birthDate: string;
  birthTime: string;
  birthTimeUnknown: boolean;
  birthPlace: string;
  bloodType: string;
  siblingOrder: string;
  /** Optional parents' birth data; refines the illustrative birth-color palette. */
  father?: ParentBirth | null;
  mother?: ParentBirth | null;
};

export const PREFECTURES = japaneseRegions;

const BLOOD_TYPES = ["A", "B", "O", "AB"] as const;


export const inputClass =
  "field-luminous w-full rounded-lg border border-primary/15 bg-background/45 px-4 py-3 text-base text-foreground outline-none transition-all duration-300 placeholder:text-muted-foreground focus:border-primary/70 disabled:cursor-not-allowed disabled:opacity-40";

const chipBase =
  "h-12 rounded-lg border px-2 text-sm font-medium transition-all duration-300";

const chipSelected = "border-primary/80 bg-primary/15 text-primary shadow-champagne";
const chipIdle = "border-primary/15 bg-background/40 text-foreground hover:border-primary/45 hover:bg-primary/5";

type Props = { onComplete: (profile: UserProfile, nickname?: string) => Promise<void>; language: Language; signedIn: boolean; initialProfile?: UserProfile; onLanguageChange?: (language: Language) => void };

export default function Onboarding({ onComplete, language, signedIn, initialProfile, onLanguageChange }: Props) {
  const t = translations[language];
  const pt = profileTranslations[language];
  const storage = profileStorageCopy[language];
  const ui = profileUiCopy[language];
  const [introVisible, setIntroVisible] = useState(!initialProfile);
  const [step, setStep] = useState(0);
  const [analyzing, setAnalyzing] = useState(false);
  const [saveError, setSaveError] = useState(false);
  const [profile, setProfile] = useState<UserProfile>(initialProfile ?? {
    nameKanji: "",
    nameKana: "",
    nameRomaji: "",
    gender: "undisclosed",
    birthCity: "",
    birthDate: "",
    birthTime: "",
    birthTimeUnknown: false,
    birthPlace: "",
    bloodType: "",
    siblingOrder: "",
  });

  const storedNickname = useOwnerNickname();
  const [nicknameDraft, setNicknameDraft] = useState<string | null>(null);
  const nickname = nicknameDraft ?? storedNickname;
  const [genderChosen, setGenderChosen] = useState(Boolean(initialProfile));
  useEffect(() => { window.scrollTo(0, 0); }, [introVisible, step]);
  const set = <K extends keyof UserProfile>(key: K, value: UserProfile[K]) =>
    setProfile((p) => ({ ...p, [key]: value }));

  const stepValid = [
    profile.nameKanji.trim() !== "" && /^[\u3041-\u309F\u30FC\s]+$/.test(profile.nameKana.trim()) && /^[A-Za-z][A-Za-z\s'-]*$/.test(profile.nameRomaji.trim()) && genderChosen && profile.birthDate !== "",
    addressRegion(profile.birthPlace).trim() !== "",
    profile.bloodType !== "" && profile.siblingOrder !== "",
  ][step];

  const isLast = step === t.steps.length - 1;

  const handlePrimary = async () => {
    if (!stepValid) return;
    if (!isLast) {
      setStep((s) => s + 1);
      return;
    }
    setAnalyzing(true);
    setSaveError(false);
    try {
      await onComplete({
        ...profile,
        nameKanji: finalizePersonalName(profile.nameKanji),
        nameKana: finalizePersonalName(profile.nameKana),
        nameRomaji: finalizePersonalName(profile.nameRomaji, true),
        birthTimeUnknown: profile.birthTimeUnknown || profile.birthTime === "",
        father: validParent(profile.father),
        mother: validParent(profile.mother),
      }, normalizeNickname(nickname));
    } catch {
      setSaveError(true);
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="celestial-scene relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-background px-4 py-10 sm:py-14">
      {onLanguageChange && <LanguageSelector language={language} onChange={onLanguageChange} />}
      <div aria-hidden="true" className="celestial-stars" />
      <div aria-hidden="true" className="celestial-orbit -left-64 -top-64 sm:-left-52 sm:-top-72" />
      <div aria-hidden="true" className="celestial-orbit -bottom-80 -right-72 sm:-right-52" />
      <svg aria-hidden="true" className="pointer-events-none absolute right-[8%] top-[12%] hidden h-36 w-40 text-primary/25 md:block" viewBox="0 0 160 144" fill="none">
        <path d="M10 96 51 30 97 58 143 12M51 30l17 100 29-72 46 58" stroke="currentColor" strokeWidth=".7" />
        {[ [10,96], [51,30], [97,58], [143,12], [68,130], [143,116] ].map(([cx, cy]) => <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="2" fill="currentColor" />)}
      </svg>
      <div className="relative z-10 w-full max-w-md">
        {/* Brand */}
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex size-20 items-center justify-center text-primary">
            <AgolmenLogo className="size-20 object-contain" />
          </div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-primary/90">
            AGOLMEN'S COMPASS
          </p>
          <h1 className="mt-2 font-serif text-3xl font-bold text-gradient-gold sm:text-4xl">{t.brand}</h1>
          <p className="mt-3 text-sm text-muted-foreground">
            {t.subtitle}
          </p>
        </div>

        {/* Card */}
        {introVisible ? <div className="card-lux rounded-lg p-6 sm:p-8">
          <p className="text-xs text-primary">{ui.intro.eyebrow}</p>
          <h2 className="mt-2 font-serif text-2xl leading-snug text-gradient-gold">{ui.intro.title}</h2>
          <p className="mt-4 text-sm leading-7 text-foreground">{ui.intro.body}</p>
          <div className="mt-6 grid gap-3" aria-label={ui.intro.title}>
            {[ui.intro.inputs, ui.intro.layers, ui.intro.portrait].map((line, index) => <div key={line} className="flex items-center gap-3 border-l-2 border-primary/50 bg-primary/5 px-4 py-3"><span className="flex size-7 shrink-0 items-center justify-center rounded-full border border-primary/40 text-xs text-primary">{index + 1}</span><p className="text-sm leading-6 text-foreground">{line}</p></div>)}
          </div>
          <p className="mt-5 text-xs leading-6 text-muted-foreground">{ui.intro.note}</p>
          <Button type="button" variant="champagne" onClick={() => setIntroVisible(false)} className="mt-6 h-14 w-full whitespace-normal px-4 text-sm font-bold sm:text-base">{ui.intro.cta}<ArrowRight className="size-4" aria-hidden="true" /></Button>
        </div> : <div className="card-lux rounded-lg p-6 sm:p-8">
          <h2 className="mb-5 font-serif text-base font-semibold text-gradient-gold">{t.profileEntry}</h2>
          {/* Progress */}
          <div className="mb-7">
            <div className="mb-2 flex items-center justify-between text-xs">
              <span className="font-semibold text-primary">
                {t.step} {step + 1} / {t.steps.length}
              </span>
              <span className="font-serif text-gradient-gold font-semibold text-right">{t.steps[step]}</span>
            </div>
            <div className="h-1 w-full overflow-hidden rounded-full bg-primary/10">
              <div
                className="h-full rounded-full bg-champagne-gradient shadow-champagne transition-all duration-500 ease-out"
                 style={{ width: `${((step + 1) / t.steps.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Step 1: Birth date & time */}
          {step === 0 && (
            <div className="space-y-6">
              <div className="space-y-4">
                <div>
                  <label htmlFor="name-kanji" className="mb-2 block font-serif text-sm font-semibold text-primary">{pt.nameKanji} <span className="text-xs font-normal text-primary/70">{t.required}</span></label>
                  <input id="name-kanji" maxLength={40} placeholder={ui.placeholders.nameKanji} value={profile.nameKanji} onChange={(e) => set("nameKanji", e.target.value)} onBlur={(e) => set("nameKanji", finalizePersonalName(e.target.value))} className={inputClass} />
                </div>
                <div>
                  <label htmlFor="name-kana" className="mb-2 block font-serif text-sm font-semibold text-primary">{pt.nameKana} <span className="text-xs font-normal text-primary/70">{t.required}</span></label>
                  <input id="name-kana" maxLength={60} placeholder={ui.placeholders.nameKana} value={profile.nameKana} onChange={(e) => set("nameKana", e.target.value)} onBlur={(e) => set("nameKana", finalizePersonalName(e.target.value))} className={inputClass} />
                  {profile.nameKana && !/^[\u3041-\u309F\u30FC\s]+$/.test(profile.nameKana.trim()) && <p role="alert" className="mt-1 text-xs text-destructive">{ui.kanaError}</p>}
                </div>
                <div>
                  <label htmlFor="name-romaji" className="mb-2 block font-serif text-sm font-semibold text-primary">{pt.nameRomaji} <span className="text-xs font-normal text-primary/70">{t.required}</span></label>
                  <input id="name-romaji" maxLength={60} placeholder={ui.placeholders.nameRomaji} value={profile.nameRomaji} onChange={(e) => set("nameRomaji", e.target.value)} onBlur={(e) => set("nameRomaji", finalizePersonalName(e.target.value, true))} className={inputClass} />
                  {profile.nameRomaji && !/^[A-Za-z][A-Za-z\s'-]*$/.test(profile.nameRomaji.trim()) && <p role="alert" className="mt-1 text-xs text-destructive">{pt.romajiError}</p>}
                  <p className="mt-1 text-xs text-muted-foreground">{pt.romajiHint}</p>
                </div>
                <div>
                  <label htmlFor="name-nickname" className="mb-2 block font-serif text-sm font-semibold text-primary">{ui.nickname.label} <span className="text-xs font-normal text-primary/70">{ui.nickname.optional}</span></label>
                  <input id="name-nickname" maxLength={NICKNAME_MAX} placeholder={ui.nickname.placeholder} value={nickname} aria-describedby="name-nickname-hint" onChange={(e) => setNicknameDraft(e.target.value)} className={inputClass} />
                  <p id="name-nickname-hint" className="mt-1 text-xs text-muted-foreground">{ui.nickname.hint}</p>
                </div>
              </div>
              <div>
                <label htmlFor="gender" className="mb-2 block font-serif text-sm font-semibold text-primary">{storage.gender} <span className="text-xs font-normal text-primary/70">{t.required}</span></label>
                <select id="gender" value={genderChosen ? profile.gender : ""} onChange={(e) => { if (!e.target.value) return; setGenderChosen(true); set("gender", e.target.value as UserProfile["gender"]); }} className={inputClass}>
                  {!genderChosen && <option value="" disabled>{ui.selectGender}</option>}
                  <option value="undisclosed">{storage.undisclosed}</option><option value="female">{storage.female}</option><option value="male">{storage.male}</option><option value="other">{storage.other}</option>
                </select>
              </div>
              <div>
                <label htmlFor="birth-date" className="mb-2 flex items-center gap-2 font-serif text-sm font-semibold text-primary">
                  <CalendarDays className="size-4 stroke-[1.4]" aria-hidden="true" />
                  {t.birthDate} <span className="text-xs font-normal text-primary/70">{t.required}</span>
                </label>
                <input
                  id="birth-date"
                  type="date"
                  value={profile.birthDate}
                  max="2026-12-31"
                  onChange={(e) => set("birthDate", e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="birth-time" className="mb-2 flex items-center gap-2 font-serif text-sm font-semibold text-primary">
                  <Clock3 className="size-4 stroke-[1.4]" aria-hidden="true" />
                  {t.birthTime} <span className="text-xs font-normal text-primary/70">{pt.optional}</span>
                </label>
                <input
                  id="birth-time"
                  type="time"
                  value={profile.birthTime}
                  disabled={profile.birthTimeUnknown}
                  onChange={(e) => set("birthTime", e.target.value)}
                  className={inputClass}
                />
                <label className="mt-3 flex cursor-pointer items-center gap-2 text-sm text-muted-foreground">
                  <input
                    type="checkbox"
                    checked={profile.birthTimeUnknown}
                    onChange={(e) => {
                      set("birthTimeUnknown", e.target.checked);
                      if (e.target.checked) set("birthTime", "");
                    }}
                    className="size-4 rounded border-input accent-[var(--primary)]"
                  />
                  {t.timeUnknown}
                </label>
              </div>
            </div>
          )}

          {/* Step 2: Birth place */}
          {step === 1 && (
            <div>
              <BirthplaceFields language={language} birthPlace={profile.birthPlace} birthCity={profile.birthCity} onChange={(birthPlace, birthCity) => setProfile(p => ({ ...p, birthPlace, birthCity }))} className={inputClass} />
              <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                 {t.placeHint}
              </p>
              <div className="mt-6 border-t border-primary/15 pt-5">
                <ParentFields language={language} father={profile.father ?? null} mother={profile.mother ?? null}
                  onChange={(father, mother) => setProfile(p => ({ ...p, father, mother }))} className={inputClass} />
              </div>
            </div>
          )}

          {/* Step 3: Blood type & sibling order */}
          {step === 2 && (
            <div className="space-y-6">
              <div>
                <p className="mb-2 flex items-center gap-2 font-serif text-sm font-semibold text-primary">
                  <Droplets className="size-4 stroke-[1.4]" aria-hidden="true" />
                   {t.bloodType} <span className="text-xs font-normal text-primary/70">{t.required}</span>
                </p>
                <div className="grid grid-cols-4 gap-2">
                  {BLOOD_TYPES.map((bt) => (
                    <Button
                      key={bt}
                      type="button"
                      variant="outline"
                      onClick={() => set("bloodType", bt)}
                      aria-pressed={profile.bloodType === bt}
                      className={`${chipBase} ${
                        profile.bloodType === bt ? chipSelected : chipIdle
                      }`}
                    >
                       {bt}{t.bloodSuffix}
                    </Button>
                  ))}
                </div>
              </div>
              <div>
                <p className="mb-2 flex items-center gap-2 font-serif text-sm font-semibold text-primary">
                  <Network className="size-4 stroke-[1.4]" aria-hidden="true" />
                   {t.siblingOrder} <span className="text-xs font-normal text-primary/70">{t.required}</span>
                </p>
                <SiblingSelect language={language} value={profile.siblingOrder} onChange={(v) => set("siblingOrder", v)} className={inputClass} />
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="mt-8 space-y-3">
             {!signedIn && <p className="text-xs text-muted-foreground">{storage.signInRequired}</p>}
             {saveError && <p role="alert" className="text-xs text-destructive">{storage.saveError}</p>}
            {step > 0 && (
              <Button
                type="button"
                variant="outline"
                onClick={() => setStep((s) => s - 1)}
                disabled={analyzing}
                className="h-11 w-full rounded-lg border-primary/20 bg-transparent text-sm text-muted-foreground hover:border-primary/50 hover:bg-primary/5 hover:text-foreground"
              >
                 {t.back}
              </Button>
            )}
            <Button
              type="button"
              variant="champagne"
              onClick={handlePrimary}
              disabled={!stepValid || analyzing}
              className="h-14 w-full rounded-lg px-3 text-sm font-bold transition-all duration-300 sm:text-base disabled:opacity-35 disabled:shadow-none"
            >
              {analyzing ? (signedIn ? storage.saving : t.analyzing) : isLast ? (
                 <><Sparkles className="size-4" aria-hidden="true" />{t.analyze}</>
              ) : (
                 t.next
              )}
            </Button>
          </div>
        </div>}

        <p className="mt-6 text-center text-xs text-muted-foreground">
           {t.privacy}
        </p>
      </div>
      {analyzing && <div className="fixed inset-0 z-[80] flex items-center justify-center bg-background/95 backdrop-blur-lg"><AgolmenLoading compact label={signedIn ? storage.saving : t.analyzing} /></div>}
    </div>
  );
}
