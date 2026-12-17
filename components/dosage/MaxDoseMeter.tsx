import { ShieldCheck, TriangleAlert } from "lucide-react";
import type { DosageOutcome } from "@/lib/domain/calculation-result";
import { maxDosePercent } from "@/lib/format/max-dose-percent";
import { maxDoseDetail, maxDoseTitle } from "@/lib/format/max-dose-label";
import { maxDoseTone, type MaxDoseTone } from "@/lib/format/max-dose-tone";
import { Meter } from "@/components/ui/meter";
import { cn } from "@/lib/utils";

const BOX: Record<MaxDoseTone, string> = {
  neutral: "border-border bg-muted/40",
  warning: "border-warning/35 bg-warning-muted text-warning-text",
  destructive: "border-destructive/25 bg-destructive-muted text-destructive",
};

/**
 * Дээд тунгийн хэмжүүр — Figma "Max-dose meter" (V3 · 02).
 *
 * Өмнөх `MaxDoseIndicator` (хувь) ба `CapAlert` (таслалт) хоёрыг нэгтгэв:
 * хоёул нэг асуултад — «хязгаартаа хэр ойр вэ?» — хариулдаг байсан ч
 * хоёр өөр хэлбэрээр. Одоо нэг хэмжүүр, өнгө нь `maxDoseTone`-оор, хувь
 * нь ҮРГЭЛЖ текстээр.
 */
export default function MaxDoseMeter({
  outcome,
}: {
  readonly outcome: DosageOutcome;
}) {
  const percent = maxDosePercent(outcome);
  if (percent === undefined) return null;
  const tone = maxDoseTone(percent, outcome.cappedAtMax);
  const Icon = tone === "neutral" ? ShieldCheck : TriangleAlert;
  const title = maxDoseTitle(outcome);

  return (
    <div className={cn("space-y-2 rounded-2xl border px-4 py-3", BOX[tone])}>
      <div className="flex items-start justify-between gap-3">
        <p className="flex items-start gap-2 text-sm font-semibold">
          <Icon aria-hidden className="mt-0.5 size-4 shrink-0" />
          {title}
        </p>
        <span className="num text-base font-semibold">{percent}%</span>
      </div>
      <Meter value={percent} tone={tone} aria-label={`${title} ${percent}%`} />
      <p className="text-xs opacity-90">{maxDoseDetail(outcome)}</p>
    </div>
  );
}
