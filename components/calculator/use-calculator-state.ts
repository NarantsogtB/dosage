"use client";

import { useMemo } from "react";
import type { Drug } from "@/lib/domain/drug";
import { hasWeight, inputStatus, isReady, toPatient } from "./patient-form";
import { usePatientForm, usePatients } from "./patient-store";
import { activeOf } from "./patients";
import { useRecordHistory } from "./use-record-history";
import { useCalculatorTracking } from "./use-calculator-tracking";
import { useChoices } from "./use-choices";
import { useDosageResults } from "./use-dosage-results";
import { addDrugToActive, useSelectedDrugs } from "./use-selected-drugs";
import { useShare } from "./use-share";
import { useUndoableRemoval } from "./use-undoable-removal";

const withViewed = (drugs: readonly Drug[], viewed?: Drug): readonly Drug[] =>
  !viewed || drugs.includes(viewed) ? drugs : [...drugs, viewed];

const addActionOf = (selectedIds: readonly string[], viewed?: Drug): (() => void) | undefined =>
  !viewed || selectedIds.includes(viewed.id) ? undefined : () => addDrugToActive(viewed.id);

/**
 * Тооцоолуурын бүх төлөв нэг дор: өвчтөн, сонгосон эм, заалт/бэлдмэл,
 * буцаах, хуваалцах линк, үр дүн. `CalculatorPage` зөвхөн угсарна.
 *
 * `viewed` — эмийн хуудас (`/dose/[slug]`). Тунг нь харуулна (`shown`), гэхдээ өвчтөний
 * жагсаалт (`drugs`), түүхэнд НЭМЭХГҮЙ: эм үзэх нь жор бичих биш (2026-12-18).
 */
export const useCalculatorState = (viewed?: Drug) => {
  const [form, setForm] = usePatientForm();
  const selection = useSelectedDrugs();
  const { drugs, selectedIds } = selection;
  const choices = useChoices();
  const { onRemove, onClear } = useUndoableRemoval(selection);

  const calculated = useMemo(() => withViewed(drugs, viewed), [drugs, viewed]);
  const shown = useMemo(() => (viewed ? [viewed] : drugs), [drugs, viewed]);
  const share = useShare({ form, shownIds: shown.map((drug) => drug.id), choices });

  const patient = useMemo(() => toPatient(form), [form]);
  const ready = isReady(form);
  const results = useDosageResults({ drugs: calculated, patient, indications: choices.indications, ready });
  useCalculatorTracking({ patient, hasWeight: hasWeight(form), results });
  useRecordHistory({ label: activeOf(usePatients())?.label ?? "", patient, drugs, results, choices });

  return {
    form,
    setForm,
    selectedIds,
    drugs,
    /** Энэ хуудсанд картаар гарах эмүүд: эмийн хуудсанд тэр эм, бусад үед өвчтөний эмүүд. */
    shown,
    /** Үзэж буй эмийг өвчтөнд нэмнэ. Аль хэдийн нэмсэн, эсвэл эмийн хуудас биш бол undefined. */
    onAddViewed: addActionOf(selectedIds, viewed),
    choices,
    onRemove,
    onClear,
    share,
    patient,
    ready,
    results,
    status: inputStatus(form, shown.length > 0),
  };
};
