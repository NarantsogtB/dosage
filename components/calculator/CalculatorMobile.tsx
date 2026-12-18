"use client";

import type { ReactNode } from "react";
import Disclaimer from "@/components/Disclaimer";
import PatientHome from "@/components/home/PatientHome";
import PrintTemplate from "@/components/print/PrintTemplate";
import ActionBar from "./ActionBar";
import AddToPatientButton from "./AddToPatientButton";
import AppFooter from "./AppFooter";
import ResultsColumn from "./ResultsColumn";
import RecentDrugRows from "@/components/recent/RecentDrugRows";
import SharedNotice from "./SharedNotice";
import type { useCalculatorState } from "./use-calculator-state";

interface Props {
  readonly calc: ReturnType<typeof useCalculatorState>;
  readonly intro?: ReactNode;
  readonly children?: ReactNode;
}

type Calc = Props["calc"];

/** Эмийн хуудсанд л: үзэж буй эмийг өвчтөнд нэмэх. */
const AddViewed = ({ calc, show }: { readonly calc: Calc; readonly show: boolean }) =>
  show ? <AddToPatientButton onAdd={calc.onAddViewed} className="w-full" /> : null;

/** Нүүрэнд л: сүүлд хэрэглэсэн эм, одоогийн өвчтөний тунтай. */
const Recent = ({ calc, show }: { readonly calc: Calc; readonly show: boolean }) =>
  show ? <RecentDrugRows patient={calc.ready ? calc.patient : null} selectedIds={calc.selectedIds} /> : null;

/**
 * Mobile (<1024) тооцоолуурын хуудас: өвчтөний hero → үр дүнгийн картууд → анхааруулга
 * (бүтэн дэлгэцийн хайлт `search/SearchOverlay`). Desktop-д `desk/DeskPage`.
 */
export default function CalculatorMobile({ calc, intro, children }: Props) {
  const { drugs, shown, results, patient, ready, share } = calc;
  return (
    <main className="mx-auto w-full max-w-4xl space-y-4 px-4 py-6 sm:px-6">
      <SharedNotice notice={share.notice} onDismiss={share.dismiss} />
      <PatientHome drugs={drugs} results={results} formulations={calc.choices.formulations} ready={ready} />
      {intro}
      <AddViewed calc={calc} show={Boolean(intro)} />
      <div className="print:hidden">
        <ResultsColumn
          drugs={shown}
          results={results}
          patient={patient}
          status={calc.status}
          ready={ready}
          choices={calc.choices}
          shareFragment={share.fragment}
          onRemove={calc.onRemove}
        />
      </div>
      <Recent calc={calc} show={!intro} />
      {/* Үр дүнгийн ДООР: утсанд эхний дэлгэц тунгаар эхэлнэ. Текст нь өөрчлөгдөөгүй. */}
      <Disclaimer />
      <ActionBar drugs={shown} results={results} patient={patient} formulations={calc.choices.formulations} shareFragment={share.fragment} />
      <PrintTemplate drugs={shown} results={results} patient={patient} />
      {children}
      <AppFooter />
    </main>
  );
}
