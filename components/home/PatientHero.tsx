"use client";

import { Plus, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { hasWeight, weightKgOf } from "@/components/calculator/patient-form";
import { filledActiveOf, isFull, type PatientsState, type StoredPatient } from "@/components/calculator/patients";
import PatientMenu from "./PatientMenu";
import { requestSearchFocus } from "@/components/search/search-focus";

interface Props {
  readonly state: PatientsState;
  readonly onAdd: () => void;
  readonly onEdit: (patient: StoredPatient) => void;
  readonly onRemove: (patient: StoredPatient) => void;
}

const SearchButton = () => (
  <Button type="button" size="lg" data-tour="search" className="bg-tile text-tile-foreground hover:bg-tile/90 rounded-full" onClick={requestSearchFocus}>
    <Search aria-hidden /> Эм хайх
  </Button>
);

const Weight = ({ patient }: { readonly patient: StoredPatient }) => (
  <p className="num text-5xl leading-none font-bold">
    {hasWeight(patient.form) ? weightKgOf(patient.form) : "—"}
    <span className="text-muted-foreground ml-1.5 text-lg font-semibold">кг</span>
  </p>
);

const Empty = ({ onAdd }: { readonly onAdd: () => void }) => (
  <div className="space-y-3 py-4 text-center">
    <p className="text-muted-foreground">Өвчтөн нэмээгүй байна</p>
    <div className="flex justify-center gap-2">
      <Button type="button" size="lg" className="rounded-full" onClick={onAdd}>
        <Plus aria-hidden /> Жин оруулах
      </Button>
      <SearchButton />
    </div>
    <p className="text-muted-foreground text-xs">Жин, эмийн алийг нь ч эхэлж оруулж болно</p>
  </div>
);

const Current = ({ state, patient, onAdd, ...menu }: Props & { readonly patient: StoredPatient }) => (
  <>
    <div className="flex items-center justify-between gap-2">
      <PatientMenu state={state} patient={patient} {...menu} className="-ml-3 px-3 text-base font-semibold" />
      <Button type="button" variant="secondary" className="shrink-0 rounded-full" disabled={isFull(state)} onClick={onAdd}>
        <Plus aria-hidden /> Шинэ
      </Button>
    </div>
    <div className="flex items-end justify-between gap-3">
      <Weight patient={patient} />
      <SearchButton />
    </div>
  </>
);

/**
 * Mobile нүүрний өвчтөний хэсэг. «Солих», «Шинэ», «Эм хайх» бүгд бичигтэй: дан «+», сум,
 * «гүйлгэж солино» гурвыг сольсон. Гүйлгэж солихыг хассан — санамсаргүй гүйлгэхэд өөр
 * хүүхдийн жин идэвхжиж болзошгүй (2026-12-18).
 */
export default function PatientHero(props: Props) {
  const patient = filledActiveOf(props.state);
  return (
    <section data-tour="patient" aria-label="Өвчтөн" className="from-tile/30 -mx-4 space-y-3 bg-linear-to-b to-transparent px-4 pt-3 pb-2 sm:-mx-6 sm:px-6">
      {patient ? <Current {...props} patient={patient} /> : <Empty onAdd={props.onAdd} />}
    </section>
  );
}
