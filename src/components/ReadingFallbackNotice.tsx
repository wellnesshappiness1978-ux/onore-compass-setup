import { readingFallback } from '@/lib/reading-fallback';
import type { Language } from '@/lib/translations';

/** Quiet notice for sample prose: switches to a "being written" line once real text arrives, with a small diagnostic code and retry. */
export default function ReadingFallbackNotice({ language, arriving, code, onRetry, className = '' }: { language: Language; arriving: boolean; code?: string | undefined; onRetry: () => void; className?: string }) {
  const copy = readingFallback[language];
  const failed = Boolean(code && code !== 'PENDING');
  return (
    <div role="status" className={`rounded-md border border-primary/30 bg-primary/10 p-3 text-xs text-primary ${className}`}>
      <p>{arriving && !failed ? copy.generating : copy.note}{code && <span className="ml-1 text-[10px] text-primary/50">[code: {code}]</span>}</p>
      {failed && <button type="button" onClick={onRetry} className="mt-2 rounded-full border border-primary/50 px-3 py-1 text-[11px] text-primary transition-colors hover:bg-primary/15">{copy.retry}</button>}
    </div>
  );
}
