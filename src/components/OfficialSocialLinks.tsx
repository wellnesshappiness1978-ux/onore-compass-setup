import { officialSocialLinks } from "@/lib/official-links";
import LineIcon from "./LineIcon";

const icons = {
  instagram: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-[18px] w-[18px]" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.4" cy="6.6" r="0.9" fill="currentColor" stroke="none"/></svg>,
  youtube: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-[18px] w-[18px]" aria-hidden="true"><rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="M10 9.2v5.6l4.8-2.8z" fill="currentColor" stroke="none"/></svg>,
  tiktok: <svg viewBox="0 0 24 24" fill="currentColor" className="h-[18px] w-[18px]" aria-hidden="true"><path d="M16.6 3c.4 2.3 1.8 3.8 4 4v3.1a7.4 7.4 0 0 1-4-1.3v6.4a5.8 5.8 0 1 1-5.8-5.8c.3 0 .6 0 .9.1v3.2a2.7 2.7 0 1 0 1.8 2.5V3z"/></svg>,
  line: <LineIcon />,
} as const;

export default function OfficialSocialLinks({ label }: { label: string }) {
  return <nav aria-label={label} className="mt-4 flex flex-wrap items-center gap-3">
    <span className="text-xs tracking-widest text-primary/80">{label}</span>
    {officialSocialLinks.map(link => <a key={link.id} href={link.url} target="_blank" rel="noopener noreferrer" aria-label={link.label} title={link.label}
      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-primary/35 bg-background/40 text-primary/85 transition-colors hover:border-primary hover:bg-primary/10 hover:text-primary focus-visible:outline-2 focus-visible:outline-primary">{icons[link.id]}</a>)}
  </nav>;
}
