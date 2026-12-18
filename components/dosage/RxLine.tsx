import type { DosageOutcome, FormulationAmount } from "@/lib/domain/calculation-result";
import type { Drug } from "@/lib/domain/drug";
import { prescriptionLines } from "@/lib/format/format-prescription";
import { amountKey } from "@/lib/format/reconstitution";
import CopyButton from "@/components/summary/CopyButton";

interface Props {
  readonly drug: Drug;
  readonly outcome: DosageOutcome;
  readonly selected?: FormulationAmount;
}

/**
 * Энэ эмийн жорын мөр + хуулах — Figma "Rx line" (V3 · 02).
 *
 * Эмч хуулахаасаа ӨМНӨ яг юу хуулагдахыг харна. Бүх эмийн жорыг хуулах
 * үндсэн үйлдэл нь action bar / үр дүнгийн толгойд; энэ нь ганц эмийнх.
 */
export default function RxLine(props: Props) {
  const lines = prescriptionLines(props.drug, props.outcome, props.selected && amountKey(props.selected));
  return (
    <div className="mx-4 mt-3 flex items-start gap-3 rounded-2xl border bg-muted/50 p-3.5">
      <p className="flex-1 text-sm leading-relaxed">
        <span className="font-semibold">{lines[0]}</span>
        {lines.slice(1).map((line) => (
          <span key={line} className="text-muted-foreground block text-xs">
            {line}
          </span>
        ))}
      </p>
      <CopyButton
        text={lines.join("\n")}
        drugIds={[props.drug.id]}
        variant="outline"
        size="icon"
        iconOnly
        label={`${props.drug.inn} — жорын мөр хуулах`}
        className="print:hidden"
      />
    </div>
  );
}
