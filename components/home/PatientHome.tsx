"use client";

import type { CalculationResult } from "@/lib/domain/calculation-result";
import type { Drug } from "@/lib/domain/drug";
import type { Formulations } from "@/lib/format/format-prescription";
import PatientDrugs from "./PatientDrugs";
import PatientHero from "./PatientHero";
import PatientSheet from "./PatientSheet";
import QuickTiles from "./QuickTiles";
import { usePatientActions } from "./use-patient-actions";

interface Props {
  readonly drugs: readonly Drug[];
  readonly results: ReadonlyMap<string, CalculationResult>;
  readonly formulations: Formulations;
  readonly ready: boolean;
}

const Summary = ({ drugs, results, formulations, ready }: Props) =>
  ready && drugs.length > 1 ? <PatientDrugs drugs={drugs} results={results} formulations={formulations} /> : null;

/**
 * Mobile нүүр (<lg): өвчтөн + хэрэгслийн нэг мөр + «Энэ өвчтөнд». Нэг эмтэй үед жагсаалт
 * гаргахгүй: доорх картад яг ижил тун байгаа. Desktop-д `desk/` хэрэглэнэ.
 */
export default function PatientHome(props: Props) {
  const actions = usePatientActions();
  const { target } = actions;

  return (
    <div className="space-y-4 lg:hidden print:hidden">
      <PatientHero state={actions.state} onAdd={actions.onAdd} onEdit={actions.onEdit} onRemove={actions.onRemove} />
      <QuickTiles />
      <Summary {...props} />
      <PatientSheet open={target !== null} editing={target?.editing} onClose={actions.close} />
    </div>
  );
}
