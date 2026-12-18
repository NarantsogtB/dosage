"use client";

import { Search } from "lucide-react";
import { Kbd } from "@/components/ui/kbd";
import FavoriteDrugs from "@/components/drugs/FavoriteDrugs";
import RecentDrugRows from "@/components/recent/RecentDrugRows";
import { openSearch } from "@/components/search/search-open";
import ResultsColumn from "@/components/calculator/ResultsColumn";
import type { useCalculatorState } from "@/components/calculator/use-calculator-state";

const SearchBar = () => (
  <button
    type="button"
    data-tour="search"
    onClick={() => openSearch()}
    className="bg-card hover:bg-accent focus-visible:ring-ring/50 flex h-14 w-full items-center gap-3 rounded-full border px-5 text-left outline-none focus-visible:ring-[3px]"
  >
    <Search aria-hidden className="text-muted-foreground size-5" />
    <span className="text-muted-foreground flex-1">paracetamol / парацетамол</span>
    <Kbd>/</Kbd>
  </button>
);

type Calc = ReturnType<typeof useCalculatorState>;

/** Өвчтөнд эм сонгосон бол тооцооны картууд шууд энд (mobile-тай ижил) — эм бүрийг нээх шаардлагагүй. */
const PatientResults = ({ calc }: { readonly calc: Calc }) =>
  calc.drugs.length === 0 ? null : (
    <ResultsColumn
      drugs={calc.drugs}
      results={calc.results}
      patient={calc.patient}
      status={calc.status}
      ready={calc.ready}
      choices={calc.choices}
      shareFragment={calc.share.fragment}
      onRemove={calc.onRemove}
    />
  );

/** `/dose` dashboard-ын гол багана (520px): хайлт, энэ өвчтөний тооцоо, сүүлд хэрэглэсэн эм, миний эмүүд. */
export default function DashboardMain({ calc }: { readonly calc: Calc }) {
  return (
    <div className="space-y-4">
      <SearchBar />
      <PatientResults calc={calc} />
      <RecentDrugRows patient={calc.ready ? calc.patient : null} selectedIds={calc.selectedIds} />
      <div className="bg-card rounded-2xl p-4">
        <FavoriteDrugs />
      </div>
    </div>
  );
}
