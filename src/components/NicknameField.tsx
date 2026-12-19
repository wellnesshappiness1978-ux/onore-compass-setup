import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { inputClass } from "./Onboarding";
import type { Language } from "@/lib/translations";
import { profileUiCopy } from "@/lib/profile-ui-copy";
import { NICKNAME_MAX, normalizeNickname, setOwnerNickname, useOwnerNickname } from "@/lib/owner-nickname";
import { saveMyNickname } from "@/lib/profile-storage.functions";

/** Quick nickname editor for registered owners: add, change or clear it without re-entering the profile. */
export default function NicknameField({ language, signedIn }: { language: Language; signedIn: boolean }) {
  const t = profileUiCopy[language].nickname;
  const stored = useOwnerNickname();
  const save = useServerFn(saveMyNickname);
  const [draft, setDraft] = useState<string | null>(null);
  const [state, setState] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const value = draft ?? stored;
  const submit = async () => {
    const next = normalizeNickname(value);
    setState("saving");
    try {
      if (signedIn) await save({ data: { nickname: next } });
      setOwnerNickname(next);
      setDraft(null);
      setState("saved");
    } catch { setState("error"); }
  };
  return (
    <div className="min-w-0 border-t border-primary/20 pt-4 text-left">
      <label htmlFor="owner-nickname" className="mb-1.5 block text-xs font-semibold text-primary">{t.label} <span className="font-normal text-primary/70">{t.optional}</span></label>
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2">
        <input id="owner-nickname" className={`${inputClass} min-w-0`} maxLength={NICKNAME_MAX} placeholder={t.placeholder} value={value} aria-describedby="owner-nickname-hint" onChange={(e) => { setState("idle"); setDraft(e.target.value); }} />
        <Button type="button" variant="outline" className="h-12 shrink-0 border-primary/50 px-4 text-primary" disabled={state === "saving"} onClick={() => void submit()}>{t.save}</Button>
      </div>
      <p id="owner-nickname-hint" className="mt-1.5 text-[11px] leading-5 text-muted-foreground">{t.hint}</p>
      {state === "saved" && <p role="status" className="mt-1 flex items-center gap-1 text-xs text-primary"><Check className="size-3.5" aria-hidden="true" />{t.saved}</p>}
      {state === "error" && <p role="alert" className="mt-1 text-xs text-destructive">{t.error}</p>}
    </div>
  );
}
