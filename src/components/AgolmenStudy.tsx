import { useEffect, useState } from "react";
import { ArrowLeft, BookOpen, ExternalLink } from "lucide-react";
import { studyCopy, studyShelves, type StudyItem } from "@/lib/agolmen-study";
import { isNativeApp } from "@/lib/native-platform";
import { OFFICIAL_LINE_URL } from "@/lib/official-links";
import type { Language } from "@/lib/translations";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./ui/accordion";
import { Button } from "./ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "./ui/dialog";

/** Web-only library. Renders nothing during SSR and inside the native iOS/Android app. */
export default function AgolmenStudy({ language }: { language: Language }) {
  const [web, setWeb] = useState(false);
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<StudyItem | null>(null);
  const [selectedVolume, setSelectedVolume] = useState(0);
  const [door, setDoor] = useState("");
  useEffect(() => setWeb(!isNativeApp()), []);
  if (!web) return null;
  const copy = studyCopy[language];
  const changeOpen = (value: boolean) => {
    setOpen(value);
    if (!value) { setSelected(null); setDoor(""); }
  };
  const selectBook = (item: StudyItem, index: number) => { setSelected(item); setSelectedVolume(index); setDoor(""); };
  const companyName = selected?.name[language] ?? "";
  return <>
    <button type="button" onClick={() => changeOpen(true)} className="mt-5 grid w-full grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-lg border border-primary/30 bg-linear-to-r from-primary/10 to-transparent px-4 py-3 text-left transition-colors hover:border-primary/60">
      <BookOpen className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
      <span className="min-w-0"><span className="block font-serif text-base text-primary">{copy.title}</span><span className="block text-xs text-muted-foreground">{copy.subtitle}</span></span>
      <span className="shrink-0 text-xs text-primary/80">{copy.open} →</span>
    </button>
    <Dialog open={open} onOpenChange={changeOpen}>
      <DialogContent className="max-h-[85dvh] min-w-0 max-w-2xl overflow-y-auto overscroll-contain rounded-lg border-primary/30 bg-card p-4 sm:p-6">
        {selected ? <>
          <DialogTitle className="pr-8 font-serif text-xl text-primary sm:text-2xl"><span className="mb-2 block text-xs tracking-[0.2em] text-primary/70">{copy.volumes[selectedVolume]}</span>{selected.title[language]}</DialogTitle>
          <DialogDescription className="sr-only">{copy.title}</DialogDescription>
          <Button variant="ghost" className="h-auto min-h-9 justify-start whitespace-normal px-0 text-xs" onClick={() => { setSelected(null); setDoor(""); }}><ArrowLeft className="size-4 shrink-0" />{copy.back}</Button>
          <section className="border-l border-primary/50 pl-4">
            <h3 className="font-serif text-base text-primary">{copy.reason}</h3>
            <p className="mt-2 break-words text-sm leading-7 text-foreground">{selected.reason[language]}</p>
          </section>
          <section className="border-l border-primary/50 pl-4">
            <h3 className="font-serif text-base text-primary">{copy.philosophy}</h3>
            <p className="mt-2 break-words text-sm leading-7 text-foreground">{selected.philosophy[language]}</p>
          </section>
          <Accordion type="single" collapsible value={door} onValueChange={setDoor} className="min-w-0">
            <AccordionItem value="door" className="border-primary/30 bg-background/30">
              <AccordionTrigger className="h-auto min-h-12 whitespace-normal font-serif text-primary">{copy.door}</AccordionTrigger>
              <AccordionContent className="px-4">
                <h3 className="font-serif text-base text-primary">{copy.organization}</h3>
                <p className="mt-2 break-words text-sm leading-7 text-foreground">{companyName}</p>
                {selected.videoUrl && <div className="mt-4 min-w-0">
                  <a href={selected.videoUrl} target="_blank" rel="noopener noreferrer" className="flex min-h-10 w-full min-w-0 items-center justify-center gap-2 rounded-md border border-primary/25 bg-background/40 px-3 py-2 text-center text-xs leading-5 break-words text-primary/90 transition-colors hover:border-primary/45 hover:bg-primary/5 focus-visible:outline-2 focus-visible:outline-primary">
                    <span className="min-w-0">{copy.video}</span><ExternalLink className="size-3.5 shrink-0" aria-hidden="true" />
                  </a>
                  <p className="mt-2 break-words text-[11px] leading-5 text-muted-foreground">{copy.videoNote}</p>
                </div>}
                <div className="mt-5 flex min-w-0 flex-col items-stretch gap-3">
                  {selected.purchaseUrl && <Button asChild className="h-auto min-h-11 w-full whitespace-normal text-center"><a href={selected.purchaseUrl} target="_blank" rel="noopener noreferrer">{copy.purchase}</a></Button>}
                  <Button asChild variant={selected.purchaseUrl ? "outline" : "default"} className="h-auto min-h-11 w-full whitespace-normal text-center"><a href={OFFICIAL_LINE_URL} target="_blank" rel="noopener noreferrer">{copy.consultation}</a></Button>
                  <Button asChild variant="link" className="h-auto min-h-9 w-full whitespace-normal text-center text-primary"><a href={selected.officialUrl} target="_blank" rel="noopener noreferrer">{selected.id === "sakura-kyosai" ? copy.officialSiteGeneric : copy.officialSite}<ExternalLink className="size-3.5 shrink-0" /></a></Button>
                </div>
                <p className="mt-4 break-words text-xs leading-6 text-muted-foreground">{selected.purchaseUrl ? copy.purchaseNote : copy.memberNote(companyName)}</p>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </> : <>
          <DialogTitle className="pr-8 font-serif text-2xl text-primary">{copy.title}</DialogTitle>
          <DialogDescription className="break-words text-sm leading-7">{copy.intro}</DialogDescription>
          <div className="mt-2 space-y-5">{studyShelves.map((shelf, shelfIndex) => {
            const volumeOffset = studyShelves.slice(0, shelfIndex).reduce((sum, entry) => sum + entry.items.length, 0);
            return <section key={shelf.id} className="border-t border-primary/20 pt-5">
              <p className="text-xs tracking-[0.3em] text-primary/70">SHELF {shelfIndex + 1}</p>
              <h3 className="mt-1 break-words font-serif text-lg text-primary">{shelf.title[language]}</h3>
              <p className="mt-2 break-words text-sm leading-7 text-foreground/90">{shelf.column[language]}</p>
              <ul className="mt-3 space-y-3">{shelf.items.map((item, itemIndex) => {
                const index = volumeOffset + itemIndex;
                return <li key={item.id} className="relative overflow-hidden rounded-r-md border border-border/70 border-l-0 bg-background/40">
                  <span aria-hidden="true" className="absolute inset-y-0 left-0 w-px bg-primary/80" />
                  <button type="button" onClick={() => selectBook(item, index)} className="grid w-full min-w-0 gap-3 px-4 py-4 pl-5 text-left transition-colors hover:bg-primary/5 focus-visible:outline-2 focus-visible:outline-primary sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
                    <span className="min-w-0"><span className="block text-[11px] tracking-[0.2em] text-primary/75">{copy.volumes[index]}</span><span className="mt-1 block break-words font-serif text-sm leading-6 text-foreground">{item.title[language]}</span></span>
                    <span className="shrink-0 text-xs text-primary underline decoration-primary/40 underline-offset-4">{copy.details}</span>
                  </button>
                </li>;
              })}</ul>
            </section>;
          })}</div>
        </>}
      </DialogContent>
    </Dialog>
  </>;
}
