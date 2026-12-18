"use client";

import { Pill, Plus } from "lucide-react";
import type { CalculationResult, DosageOutcome } from "@/lib/domain/calculation-result";
import type { Drug } from "@/lib/domain/drug";
import { formatAmount } from "@/lib/format/format-amount";
import { formatDose } from "@/lib/format/format-dose";
import { prescriptionOf, type Formulations } from "@/lib/format/format-prescription";
import { selectedAmount } from "@/lib/format/selected-amount";
import { Button } from "@/components/ui/button";
import EvidenceDot from "@/components/dosage/EvidenceDot";
import { requestSearchFocus } from "@/components/search/search-focus";
import CopyButton from "@/components/summary/CopyButton";
import { drugAnchorId } from "@/components/summary/drug-anchor";

interface Props {
  readonly drugs: readonly Drug[];
  readonly results: ReadonlyMap<string, CalculationResult>;
  /** Эмчийн сонгосон бэлдмэл — картынхтай ижил мл гарна. */
  readonly formulations: Formulations;
  /** Мөрийн холбоос. Анхдагч — тухайн хуудсан дахь картын anchor (mobile). */
  readonly hrefOf?: (drug: Drug) => string;
  /** `compact` — desktop зүүн багана: дүрс tile-гүй, хавтгай мөр (Figma 126:354). */
  readonly compact?: boolean;
}

const anchorOf = (drug: Drug): string => `#${drugAnchorId(drug.id)}`;

/** «500 мг = 20 мл» — мг, мл хоёр ижил жинтэй (9c-ийн дүрэм). */
const Amount = ({ data, formulation }: { readonly data: DosageOutcome; readonly formulation?: string }) => {
  const primary = selectedAmount(data, formulation);
  return (
    <p className="num text-lg font-bold">
      {formatDose(data.perDose, data.doseUnit)}
      {primary ? <span className="text-primary"> = {formatAmount(primary)}</span> : null}
    </p>
  );
};

const Body = ({ result, formulation }: { readonly result?: CalculationResult; readonly formulation?: string }) =>
  result?.type === "dosage" ? (
    <Amount data={result.data} formulation={formulation} />
  ) : (
    <p className="text-muted-foreground text-sm">тооцоолол боломжгүй</p>
  );

interface RowProps {
  readonly drug: Drug;
  readonly result?: CalculationResult;
  readonly formulation?: string;
  readonly href: string;
  readonly compact: boolean;
}

const SHELL = {
  card: "bg-card flex items-center gap-3 rounded-2xl p-3",
  compact: "flex items-center gap-3 py-1.5",
} as const;

const RowTile = ({ show }: { readonly show: boolean }) =>
  show ? (
    <span className="bg-tile text-tile-foreground grid size-11 shrink-0 place-items-center rounded-xl">
      <Pill aria-hidden className="size-5" />
    </span>
  ) : null;

const DrugRow = ({ drug, result, formulation, href, compact }: RowProps) => {
  const line = prescriptionOf(drug, result, formulation);
  return (
    <li className={SHELL[compact ? "compact" : "card"]}>
      <RowTile show={!compact} />
      <a href={href} className="min-w-0 flex-1">
        <span className="flex items-center gap-2">
          <span className="truncate font-semibold">{drug.innMn}</span>
          <EvidenceDot drug={drug} />
        </span>
        <Body result={result} formulation={formulation} />
      </a>
      {line ? (
        <CopyButton text={line} drugIds={[drug.id]} variant="ghost" size="icon" label={`${drug.innMn} — жор хуулах`} iconOnly />
      ) : null}
    </li>
  );
};

const List = ({ drugs, results, formulations, hrefOf, compact }: Required<Props>) =>
  drugs.length === 0 ? (
    <p className="text-muted-foreground text-sm">Эм нэмээгүй байна.</p>
  ) : (
    <ul className={compact ? "divide-border/60 divide-y" : "space-y-2"}>
      {drugs.map((drug) => (
        <DrugRow key={drug.id} drug={drug} result={results.get(drug.id)} formulation={formulations.get(drug.id)} href={hrefOf(drug)} compact={compact} />
      ))}
    </ul>
  );

/** «Энэ өвчтөнд» — идэвхтэй өвчтөний эмүүд, нэг мөр = нэг эм. */
export default function PatientDrugs(props: Props) {
  return (
    <section aria-labelledby="patient-drugs" className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 id="patient-drugs" className="text-xl font-bold">
          Энэ өвчтөнд
        </h2>
        <Button type="button" variant="secondary" size="sm" className="rounded-full" onClick={requestSearchFocus}>
          <Plus aria-hidden /> Эм нэмэх
        </Button>
      </div>
      <List drugs={props.drugs} results={props.results} formulations={props.formulations} hrefOf={props.hrefOf ?? anchorOf} compact={props.compact ?? false} />
    </section>
  );
}
