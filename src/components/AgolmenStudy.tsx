import { useEffect, useState } from "react";
import { toast } from "sonner";
import { BookOpen } from "lucide-react";
import { studyCopy, studyShelves } from "@/lib/agolmen-study";
import { isNativeApp } from "@/lib/native-platform";
import type { Language } from "@/lib/translations";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "./ui/dialog";

/** Web-only library. Renders nothing during SSR and inside the native iOS/Android app. */
export default function AgolmenStudy({ language }: { language: Language }) {
  const [web, setWeb] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => setWeb(!isNativeApp()), []);
  if (!web) return null;
  const copy = studyCopy[language];
  return <>
    <button type="button" onClick={() => setOpen(true)} className="mt-5 grid w-full grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-lg border border-primary/30 bg-linear-to-r from-primary/10 to-transparent px-4 py-3 text-left transition-colors hover:border-primary/60">
      <BookOpen className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
      <span className="min-w-0"><span className="block font-serif text-base text-primary">{copy.title}</span><span className="block text-xs text-muted-foreground">{copy.subtitle}</span></span>
      <span className="shrink-0 text-xs text-primary/80">{copy.open} →</span>
    </button>
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-h-[85dvh] max-w-2xl overflow-y-auto rounded-lg border-primary/30 bg-card">
        <DialogTitle className="pr-6 font-serif text-2xl text-primary">{copy.title}</DialogTitle>
        <DialogDescription className="text-sm leading-7">{copy.subtitle}。{copy.intro}</DialogDescription>
        <div className="mt-2 space-y-5">{studyShelves.map((shelf, index) => <section key={shelf.id} className="border-t border-primary/20 pt-5">
          <p className="text-xs tracking-[0.3em] text-primary/70">SHELF {index + 1}</p>
          <h3 className="mt-1 font-serif text-lg text-primary break-words">{shelf.title[language]}</h3>
          <p className="mt-2 text-sm leading-7 text-foreground/90">{shelf.column[language]}</p>
          <ul className="mt-3 space-y-2">{shelf.items.map(item => <li key={item.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-md border border-border/60 bg-background/40 px-3 py-2">
            <span className="min-w-0 break-words text-sm text-foreground">{item.name}</span>
            {item.url
              ? <a href={item.url} target="_blank" rel="noopener noreferrer" className="shrink-0 text-xs text-primary underline underline-offset-4">{copy.details}</a>
              : <button type="button" onClick={() => toast(copy.pending)} className="shrink-0 text-xs text-primary underline underline-offset-4">{copy.details}</button>}
          </li>)}</ul>
        </section>)}</div>
      </DialogContent>
    </Dialog>
  </>;
}
