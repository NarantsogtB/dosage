import { track } from "@/lib/analytics/track";
import type { HistoryEntry } from "@/lib/history/history";
import { toPatient, type PatientForm } from "@/components/calculator/patient-form";
import { withChoice } from "@/components/calculator/patient-extras";
import { newPatientId, snapshotState, updatePatients } from "@/components/calculator/patient-store";
import {
  activeOf,
  addPatient,
  newPatient,
  removePatient,
  setActive,
  updatePatient,
  type PatientsState,
  type StoredPatient,
} from "@/components/calculator/patients";
import { addDrugToActive } from "@/components/calculator/use-selected-drugs";

const MONTHS_PER_YEAR = 12;

const formOf = (entry: HistoryEntry): PatientForm => ({
  weight: String(entry.weightKg),
  weightUnit: "kg",
  years: String(Math.floor(entry.ageMonths / MONTHS_PER_YEAR)),
  months: String(entry.ageMonths % MONTHS_PER_YEAR),
});

const identityOf = (label: string, weightKg: number, ageMonths: number): string =>
  [label, weightKg, ageMonths].join("|");

const identityOfPatient = (patient: StoredPatient): string => {
  const { weightKg, ageMonths } = toPatient(patient.form);
  return identityOf(patient.label, weightKg, ageMonths);
};

/** Шошго, жин, нас нь яг таарах өвчтөн жагсаалтад байвал — хуулбар үүсгэхгүй, түүн рүү шилжинэ. */
export const findPatientOf = (state: PatientsState, entry: HistoryEntry): StoredPatient | undefined => {
  const wanted = identityOf(entry.label, entry.weightKg, entry.ageMonths);
  return state.patients.find((patient) => identityOfPatient(patient) === wanted);
};

const withEntryDrug = (state: PatientsState, entry: HistoryEntry): PatientsState => {
  const patient = activeOf(state);
  if (!patient) return state;
  const { drugId, indication, formulation } = entry;
  return updatePatient(state, patient.id, {
    drugIds: [...new Set([...patient.drugIds, drugId])],
    choices: withChoice(patient.choices, drugId, { indication, formulation }),
  });
};

const withEntryPatient = (state: PatientsState, entry: HistoryEntry, newId: string): PatientsState | null => {
  const existing = findPatientOf(state, entry);
  if (existing) return setActive(state, existing.id);
  return addPatient(state, { ...newPatient(newId, formOf(entry)), label: entry.label });
};

/**
 * Түүхийн өвчтөнийг нээсэн төлөв. Жагсаалт дүүрсэн бол `null` — идэвхтэй өвчтөнийг
 * ХЭЗЭЭ Ч дарж бичихгүй (өмнө нь чимээгүй дардаг байсан, 2026-12-18).
 */
export const reopenedState = (state: PatientsState, entry: HistoryEntry, newId: string): PatientsState | null => {
  const opened = withEntryPatient(state, entry, newId);
  return opened && withEntryDrug(opened, entry);
};

/** Өвчтөнийг нээнэ. `replaceId` — дүүрсэн үед эмчийн ӨӨРӨӨ сонгож хассан өвчтөн. Нээгдсэн эсэх. */
export const reopenEntry = (entry: HistoryEntry, replaceId?: string): boolean => {
  const base = replaceId ? removePatient(snapshotState(), replaceId) : snapshotState();
  const next = reopenedState(base, entry, newPatientId());
  if (!next) return false;
  updatePatients(() => next);
  track({ name: "history_entry_opened", drugId: entry.drugId });
  return true;
};

/** Зөвхөн ЭМИЙГ одоогийн өвчтөнд нэмнэ — хуучин жин, нас хэрэглэхгүй. */
export const applyEntryDrug = (entry: HistoryEntry): void => addDrugToActive(entry.drugId);
