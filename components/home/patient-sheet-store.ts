"use client";

import { useSyncExternalStore } from "react";
import { snapshotState } from "@/components/calculator/patient-store";
import { activeOf, isDraft, type PatientsState, type StoredPatient } from "@/components/calculator/patients";

/** Өвчтөний маягтын нээлт: `{}` = шинэ, `{editing}` = засах, null = хаалттай. */
export type SheetTarget = { readonly editing?: StoredPatient } | null;

let target: SheetTarget = null;
const listeners = new Set<() => void>();

const set = (next: SheetTarget): void => {
  target = next;
  listeners.forEach((listener) => listener());
};

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

export const useSheetTarget = (): SheetTarget => useSyncExternalStore(subscribe, () => target, () => null);

export const closeSheet = (): void => set(null);
export const editPatient = (editing: StoredPatient): void => set({ editing });

/**
 * «Шинэ өвчтөн». Эмээ ЭХЭЛЖ сонгосон бол жингүй ноорог өвчтөн аль хэдийн байгаа —
 * түүнийг бөглөнө, хоёр дахийг үүсгэхгүй (өмнө нь сонгосон эм нь ноорогтоо үлддэг байв).
 */
export const targetForNew = (state: PatientsState): SheetTarget => {
  const draft = state.patients.find(isDraft);
  return draft ? { editing: draft } : {};
};

export const addNewPatient = (): void => set(targetForNew(snapshotState()));

/** Дутуу жин, насыг нөхөх: идэвхтэй өвчтөн байвал түүнийг, үгүй бол шинээр. */
export const completeActivePatient = (): void => {
  const active = activeOf(snapshotState());
  set(active ? { editing: active } : {});
};
