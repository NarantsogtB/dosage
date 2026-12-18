"use client";

import { Pencil, Plus, Trash2, User } from "lucide-react";
import type { CalculationResult } from "@/lib/domain/calculation-result";
import type { Drug } from "@/lib/domain/drug";
import type { Formulations } from "@/lib/format/format-prescription";
import { drugPath } from "@/lib/drug-page/drug-page-meta";
import { Button } from "@/components/ui/button";
import AgeDisplay from "@/components/dosage/AgeDisplay";
import { hasAge, hasWeight, toPatient, weightKgOf } from "@/components/calculator/patient-form";
import { updatePatients } from "@/components/calculator/patient-store";
import { filledActiveOf, isDraft, isFull, labelOf, setActive, weightTextOf, type PatientsState, type StoredPatient } from "@/components/calculator/patients";
import PatientDrugs from "@/components/home/PatientDrugs";
import PatientSheet from "@/components/home/PatientSheet";
import QuickTiles from "@/components/home/QuickTiles";
import type { usePatientActions } from "@/components/home/use-patient-actions";

type Actions = ReturnType<typeof usePatientActions>;

interface Props {
  readonly actions: Actions;
  readonly drugs: readonly Drug[];
  readonly results: ReadonlyMap<string, CalculationResult>;
  readonly formulations: Formulations;
  /** Нүүрэнд false: ижил тун гол баганад картаар гардаг тул давтахгүй. */
  readonly showDrugs?: boolean;
}

const Age = ({ patient }: { readonly patient: StoredPatient }) =>
  hasAge(patient.form) ? <AgeDisplay ageMonths={toPatient(patient.form).ageMonths} /> : <>нас оруулаагүй</>;

const Current = ({ patient, actions }: { readonly patient: StoredPatient; readonly actions: Actions }) => (
  <>
    <div>
      <p className="truncate text-base font-semibold">{labelOf(patient)} · <Age patient={patient} /></p>
      <p className="num mt-2 text-5xl leading-none font-bold">
        {hasWeight(patient.form) ? weightKgOf(patient.form) : "—"}
        <span className="text-muted-foreground ml-1.5 text-lg font-semibold">кг</span>
      </p>
    </div>
    <div className="flex gap-2">
      <Button type="button" variant="secondary" className="flex-1 rounded-full" onClick={() => actions.onEdit(patient)}>
        <Pencil aria-hidden /> Жин, нас засах
      </Button>
      <Button type="button" variant="ghost" size="icon" aria-label={`${labelOf(patient)} устгах`} onClick={() => actions.onRemove(patient)}>
        <Trash2 aria-hidden />
      </Button>
    </div>
  </>
);

const Nobody = ({ onAdd }: { readonly onAdd: () => void }) => (
  <>
    <p className="text-muted-foreground text-sm">Өвчтөн нэмээгүй байна. Жин, эмийн алийг нь ч эхэлж оруулж болно.</p>
    <Button type="button" size="lg" className="w-full rounded-full" onClick={onAdd}>
      <Plus aria-hidden /> Жин, нас оруулах
    </Button>
  </>
);

const AddButton = ({ state, onAdd }: { readonly state: PatientsState; readonly onAdd: () => void }) => (
  <Button type="button" variant="secondary" size="sm" className="rounded-full" disabled={isFull(state)} onClick={onAdd}>
    <Plus aria-hidden /> Шинэ өвчтөн
  </Button>
);

const SwitchRow = ({ patient }: { readonly patient: StoredPatient }) => (
  <li>
    <button
      type="button"
      onClick={() => updatePatients((state) => setActive(state, patient.id))}
      className="bg-muted/50 hover:bg-accent focus-visible:ring-ring/50 flex min-h-14 w-full items-center gap-3 rounded-xl p-2.5 text-left outline-none focus-visible:ring-[3px]"
    >
      <span className="bg-muted text-muted-foreground grid size-9 shrink-0 place-items-center rounded-lg">
        <User aria-hidden className="size-4" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-semibold">{labelOf(patient)}</span>
        <span className="text-muted-foreground block text-xs"><span className="num">{weightTextOf(patient)}</span> · <Age patient={patient} /></span>
      </span>
      <span className="text-primary text-xs font-semibold">Солих</span>
    </button>
  </li>
);

const othersOf = (state: PatientsState): readonly StoredPatient[] =>
  state.patients.filter((patient) => patient.id !== state.activeId && !isDraft(patient));

const Others = ({ patients }: { readonly patients: readonly StoredPatient[] }) =>
  patients.length === 0 ? null : (
    <div className="space-y-2 border-t pt-3">
      <h3 id="patient-list" className="text-muted-foreground text-xs font-medium">Өөр өвчтөн рүү солих</h3>
      <ul aria-labelledby="patient-list" className="space-y-2">{patients.map((patient) => <SwitchRow key={patient.id} patient={patient} />)}</ul>
    </div>
  );

/** Одоогийн өвчтөн ба солих жагсаалт НЭГ картанд: өмнө нь идэвхтэй өвчтөн хоёр газар давтагддаг байв. */
const PatientCard = ({ actions }: { readonly actions: Actions }) => {
  const { state } = actions;
  const active = filledActiveOf(state);
  return (
    <section data-tour="patient" aria-label="Одоогийн өвчтөн" className="bg-card space-y-4 rounded-2xl p-4">
      <div className="flex items-center justify-between">
        <h2 className="text-muted-foreground text-xs font-medium">Одоогийн өвчтөн</h2>
        <AddButton state={state} onAdd={actions.onAdd} />
      </div>
      {active ? <Current patient={active} actions={actions} /> : <Nobody onAdd={actions.onAdd} />}
      <Others patients={othersOf(state)} />
    </section>
  );
};

const DrugsCard = ({ drugs, results, formulations, show }: Pick<Props, "drugs" | "results" | "formulations"> & { readonly show: boolean }) =>
  show ? (
    <div className="bg-card rounded-2xl p-4">
      <PatientDrugs drugs={drugs} results={results} formulations={formulations} hrefOf={drugPath} compact />
    </div>
  ) : null;

/** Desktop зүүн багана (296px): өвчтөн + солих, «Энэ өвчтөнд», хэрэгслүүд. */
export default function PatientColumn({ actions, drugs, results, formulations, showDrugs }: Props) {
  return (
    <div className="space-y-4">
      <PatientCard actions={actions} />
      <DrugsCard drugs={drugs} results={results} formulations={formulations} show={showDrugs !== false} />
      <div className="bg-card rounded-2xl p-4"><QuickTiles compact /></div>
      <PatientSheet open={actions.target !== null} editing={actions.target?.editing} onClose={actions.close} />
    </div>
  );
}
