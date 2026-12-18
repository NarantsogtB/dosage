"use client";

import { useMemo } from "react";
import Link from "next/link";
import { ChevronRight, Pill } from "lucide-react";
import type { CalculationResult } from "@/lib/domain/calculation-result";
import type { Drug } from "@/lib/domain/drug";
import type { Patient } from "@/lib/domain/patient";
import { DRUG_BY_ID } from "@/lib/data/drugs";
import { CATEGORY_LABELS } from "@/lib/data/labels/category-labels";
import { calculateDosage } from "@/lib/engine";
import { track } from "@/lib/analytics/track";
import { formatDose } from "@/lib/format/format-dose";
import { usePickDrug } from "@/components/search/use-pick-drug";
import { useRecentDrugIds } from "./recent-store";

const isDrug = (drug?: Drug): drug is Drug => drug !== undefined;

const doseText = (result: CalculationResult): string =>
  result.type === "dosage" ? formatDose(result.data.perDose, result.data.doseUnit) : "энэ өвчтөнд тун гарахгүй";

const Dose = ({ drug, patient }: { readonly drug: Drug; readonly patient: Patient | null }) => {
  const result = useMemo(() => patient && calculateDosage(drug, patient), [drug, patient]);
  return result ? <span className="num text-sm font-semibold">{doseText(result)}</span> : null;
};

const Row = ({ drug, patient, onPick }: { readonly drug: Drug; readonly patient: Patient | null; readonly onPick: () => void }) => (
  <li>
    <button
      type="button"
      onClick={onPick}
      className="hover:bg-accent focus-visible:ring-ring/50 flex min-h-14 w-full items-center gap-3 rounded-xl px-2 py-2 text-left outline-none focus-visible:ring-[3px]"
    >
      <span className="bg-tile text-tile-foreground grid size-10 shrink-0 place-items-center rounded-xl">
        <Pill aria-hidden className="size-5" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate font-semibold">{drug.innMn}</span>
        <span className="text-muted-foreground block truncate text-xs">{drug.inn} · {CATEGORY_LABELS[drug.category]}</span>
      </span>
      <Dose drug={drug} patient={patient} />
      <ChevronRight aria-hidden className="text-muted-foreground size-4 shrink-0" />
    </button>
  </li>
);

interface Props {
  /** Жин, нас бүрэн бол одоогийн өвчтөн; үгүй бол null — тун харуулахгүй. */
  readonly patient: Patient | null;
  readonly selectedIds: readonly string[];
}

const noteOf = (patient: Patient | null): string =>
  patient ? "Тун нь одоогийн өвчтөний жингээр. Өвчтөн солигдохгүй." : "Дарахад эм сонгогдоно, дараа нь жин асууна.";

/**
 * «Сүүлд хэрэглэсэн эм» — ЭМИЙН жагсаалт. Өмнө нь энэ байранд «Сүүлийн тооцоо» (хуучин
 * өвчтөний түүх) байсан тул эм сонгох гэж дарахад хуучин өвчтөн нээгддэг байв. Хуучин
 * өвчтөний тооцоо одоо зөвхөн `/history`-д.
 */
export default function RecentDrugRows({ patient, selectedIds }: Props) {
  const pick = usePickDrug();
  const drugs = useRecentDrugIds().map((id) => DRUG_BY_ID.get(id)).filter(isDrug).filter((drug) => !selectedIds.includes(drug.id));
  const onPick = (id: string) => () => {
    track({ name: "recent_drug_used", drugId: id });
    pick(id);
  };
  return (
    <section aria-labelledby="recent-drugs" className="bg-card space-y-2 rounded-2xl p-4">
      <div className="flex items-center justify-between gap-3">
        <h2 id="recent-drugs" className="min-w-0 text-lg font-bold">Сүүлд хэрэглэсэн эм</h2>
        <Link href="/history" aria-label="Өмнөх өвчтөний түүх" className="text-primary flex min-h-11 items-center shrink-0 text-sm hover:underline">Түүх</Link>
      </div>
      {drugs.length === 0 ? (
        <p className="text-muted-foreground text-sm">Сонгосон эм тань дараагийн удаа энд гарна.</p>
      ) : (
        <>
          <p className="text-muted-foreground text-xs">{noteOf(patient)}</p>
          <ul>{drugs.map((drug) => <Row key={drug.id} drug={drug} patient={patient} onPick={onPick(drug.id)} />)}</ul>
        </>
      )}
    </section>
  );
}
