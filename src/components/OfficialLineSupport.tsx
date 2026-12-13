import { ExternalLink } from "lucide-react";
import { OFFICIAL_LINE_URL } from "@/lib/official-links";
import { supportDeliveryCopy } from "@/lib/support-delivery";
import type { Language } from "@/lib/translations";
import LineIcon from "./LineIcon";
import { Button } from "./ui/button";

export default function OfficialLineSupport({ language }: { language: Language }) {
  const copy = supportDeliveryCopy[language];
  return <aside className="border-l-2 border-primary/40 pl-3">
    <p className="text-xs leading-6 text-muted-foreground">{copy.line}</p>
    <Button asChild variant="link" className="mt-1 h-auto min-h-8 whitespace-normal px-0 text-xs text-primary">
      <a href={OFFICIAL_LINE_URL} target="_blank" rel="noopener noreferrer"><LineIcon className="size-4 shrink-0" />{copy.lineAction}<ExternalLink className="size-3 shrink-0" /></a>
    </Button>
  </aside>;
}
