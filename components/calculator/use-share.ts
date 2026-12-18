"use client";

import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { DRUG_BY_ID } from "@/lib/data/drugs";
import { hasShare, parseShare, serializeShare, type SharedCalc } from "@/lib/share/share-link";
import type { Choices } from "./use-choices";
import type { PatientForm } from "./patient-form";
import type { DrugChoices } from "./patient-extras";
import { newPatientId, snapshotState, updatePatients } from "./patient-store";
import { addPatient, newPatient, type PatientsState } from "./patients";
import { formOf, toSharedCalc } from "./share-state";

interface Input {
  readonly form: PatientForm;
  readonly shownIds: readonly string[];
  readonly choices: Choices;
}

/** Хуваалцсан линкээр нээгдсэн үеийн мэдэгдэл. */
export interface SharedNoticeState {
  readonly skipped: readonly string[];
}

const choicesOf = (calc: SharedCalc): DrugChoices =>
  Object.fromEntries(calc.drugs.map(({ id, indication, formulation }) => [id, { indication, formulation }]));

const FULL_MESSAGE = "6 өвчтөн дүүрсэн тул линкийг нээсэнгүй. Нэг өвчтөн хасаад линкээ дахин нээнэ үү.";

/** Линкийн өвчтөнийг ТУСАД НЬ нэмнэ — идэвхтэй өвчтөний жин, эмийг дарж бичихгүй. */
export const sharedState = (state: PatientsState, calc: SharedCalc, newId: string): PatientsState | null =>
  addPatient(state, {
    ...newPatient(newId, formOf(calc)),
    drugIds: calc.drugs.map((drug) => drug.id),
    choices: choicesOf(calc),
  });

const openShared = (calc: SharedCalc, onOpened: () => void): void => {
  const next = sharedState(snapshotState(), calc, newPatientId());
  if (!next) {
    toast.error(FULL_MESSAGE);
    return;
  }
  updatePatients(() => next);
  onOpened();
};

/** Fragment-ийг арилгана — дахин ачаалахад дахин сэргээхгүй, түүхэнд үлдэхгүй. */
const clearFragment = (): void =>
  history.replaceState(null, "", `${location.pathname}${location.search}`);

/**
 * Линкээр хуваалцах (Шат 5): ачаалахад `#...`-ээс сэргээж, одоогийн
 * төлөвийн fragment-ийг буцаана. Fragment сервер рүү явдаггүй.
 */
export const useShare = ({ form, shownIds, choices }: Input) => {
  const [notice, setNotice] = useState<SharedNoticeState | null>(null);
  const restored = useRef(false);

  useEffect(() => {
    if (restored.current || !hasShare(location.hash)) return;
    restored.current = true;
    const { calc, skipped } = parseShare(location.hash, DRUG_BY_ID);
    openShared(calc, () => {
      setNotice({ skipped });
      clearFragment();
    });
  }, []);

  return {
    fragment: serializeShare(toSharedCalc(form, shownIds, choices)),
    notice,
    dismiss: () => setNotice(null),
  };
};
