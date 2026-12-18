"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { List, Plus, Search } from "lucide-react";
import { DRUG_BY_ID } from "@/lib/data/drugs";
import { drugPath } from "@/lib/drug-page/drug-page-meta";
import type { HistoryEntry } from "@/lib/history/history";
import { Button } from "@/components/ui/button";
import { Kbd } from "@/components/ui/kbd";
import FavoriteDrugs from "@/components/drugs/FavoriteDrugs";
import HistoryRow from "@/components/history/HistoryRow";
import { useHistory } from "@/components/history/history-store";
import ReopenDialog from "@/components/history/ReopenDialog";
import { openSearch } from "@/components/search/search-open";
import ResultsColumn from "@/components/calculator/ResultsColumn";
import type { useCalculatorState } from "@/components/calculator/use-calculator-state";

const RECENT_COUNT = 5;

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

/** «Сүүлийн тооцоо» = түүхийн сүүлийн мөрүүд (9e). Мөр дарахад эмч сонгоно: эмийг одоогийн өвчтөнд, эсвэл хуучин өвчтөнийг (`ReopenDialog`). */
const RecentCalcs = () => {
  const router = useRouter();
  const entries = useHistory().slice(0, RECENT_COUNT);
  const [asked, setAsked] = useState<HistoryEntry | null>(null);
  const goTo = (entry: HistoryEntry) => {
    const drug = DRUG_BY_ID.get(entry.drugId);
    if (drug) router.push(drugPath(drug));
  };
  return (
    <section aria-labelledby="recent-calcs" className="bg-card space-y-3 rounded-2xl p-4">
      <div className="flex items-center justify-between">
        <h2 id="recent-calcs" className="text-xl font-bold">Сүүлийн тооцоо</h2>
        <span className="flex gap-2">
          <Button type="button" variant="secondary" size="icon-sm" aria-label="Эм нэмэх" onClick={() => openSearch()}><Plus aria-hidden /></Button>
          <Button asChild variant="secondary" size="icon-sm"><Link href="/history" aria-label="Түүх"><List aria-hidden /></Link></Button>
        </span>
      </div>
      {entries.length === 0 ? (
        <p className="text-muted-foreground text-sm">Тооцоо хараахан алга. Эм сонгож жин, насаа оруулмагц энд бичигдэнэ.</p>
      ) : (
        <ul className="space-y-2">
          {entries.map((entry) => (
            <HistoryRow key={entry.id} entry={entry} drug={DRUG_BY_ID.get(entry.drugId)} onOpen={setAsked} />
          ))}
        </ul>
      )}
      <ReopenDialog entry={asked} onClose={() => setAsked(null)} onOpened={goTo} />
    </section>
  );
};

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

/** `/dose` dashboard-ын гол багана (520px): хайлт, энэ өвчтөний тооцоо, сүүлийн тооцоо, миний эмүүд. */
export default function DashboardMain({ calc }: { readonly calc: Calc }) {
  return (
    <div className="space-y-4">
      <SearchBar />
      <PatientResults calc={calc} />
      <RecentCalcs />
      <div className="bg-card rounded-2xl p-4">
        <FavoriteDrugs />
      </div>
    </div>
  );
}
