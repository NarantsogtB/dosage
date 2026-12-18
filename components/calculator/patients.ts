import { EMPTY_FORM, formFromRecord, hasWeight, parsePatientForm, weightKgOf, type PatientForm } from "./patient-form";
import { NO_BURNS, NO_CHOICES, burnsFrom, choicesFrom, type BurnState, type DrugChoices } from "./patient-extras";

/**
 * Олон өвчтөн (Шат 9b) — цэвэр функцууд, React-гүй.
 *
 * Эмч ээлжинд хэд хэдэн хүүхэд үздэг. Өвчтөн бүр өөрийн жин, нас,
 * эмийн жагсаалттай. НЭР хадгалахгүй — зөвхөн «Ор 3» гэх мэт шошго.
 */

export const MAX_PATIENTS = 6;
const MAX_LABEL = 24;

export interface StoredPatient {
  readonly id: string;
  /**
   * «Өвчтөн 2»-ын дугаар. Үүсэхдээ НЭГ удаа олгогдоно: байрлалаар дугаарлавал
   * нэгийг устгахад үлдсэн өвчтөний нэр өөрчлөгдөж, хүүхдүүд андуурагдана.
   */
  readonly number: number;
  /** «Ор 3» гэх мэт. Заавал биш, хоосон байж болно. */
  readonly label: string;
  readonly form: PatientForm;
  readonly drugIds: readonly string[];
  /** Эм бүрийн заалт, бэлдмэл — ЗӨВХӨН энэ өвчтөнд. */
  readonly choices: DrugChoices;
  /** Түлэгдсэн бүс, өндөр, ослын цаг — ЗӨВХӨН энэ өвчтөнд. */
  readonly burns: BurnState;
}

export interface PatientsState {
  readonly patients: readonly StoredPatient[];
  readonly activeId: string | null;
  /** Хамгийн сүүлд олгосон дугаар — устгасан өвчтөний дугаар дахин гарахгүй. */
  readonly lastNumber: number;
}

export const NO_PATIENTS: PatientsState = { patients: [], activeId: null, lastNumber: 0 };

export const cleanLabel = (label: string): string => label.trim().slice(0, MAX_LABEL);

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const textOf = (value: unknown): string => (typeof value === "string" ? value : "");

const stringsOf = (value: unknown): readonly string[] =>
  Array.isArray(value) ? value.filter((item): item is string => typeof item === "string") : [];

const recordOrNull = (value: unknown): Record<string, unknown> | null =>
  isRecord(value) ? value : null;

const isNumber = (value: unknown): value is number => Number.isInteger(value) && Number(value) > 0;

const numberOr = (value: unknown, fallback: number): number => (isNumber(value) ? value : fallback);

const toStored = (value: unknown, index: number): StoredPatient | null => {
  if (!isRecord(value) || typeof value.id !== "string") return null;
  return {
    id: value.id,
    number: numberOr(value.number, index + 1),
    label: cleanLabel(textOf(value.label)),
    form: formFromRecord(recordOrNull(value.form)),
    drugIds: stringsOf(value.drugIds),
    choices: choicesFrom(value.choices),
    burns: burnsFrom(value.burns),
  };
};

const isStored = (patient: StoredPatient | null): patient is StoredPatient => patient !== null;

const hasId = (patients: readonly StoredPatient[], id: unknown): id is string =>
  patients.some((patient) => patient.id === id);

const idAt = (patients: readonly StoredPatient[], index: number): string | null =>
  patients[index]?.id ?? null;

const activeIdOf = (patients: readonly StoredPatient[], wanted: unknown): string | null =>
  hasId(patients, wanted) ? wanted : idAt(patients, 0);

const lastNumberOf = (patients: readonly StoredPatient[], saved: unknown): number =>
  Math.max(numberOr(saved, 0), ...patients.map((patient) => patient.number));

const fromRecord = (value: Record<string, unknown>): PatientsState => {
  const list = Array.isArray(value.patients) ? value.patients : [];
  const patients = list.map(toStored).filter(isStored).slice(0, MAX_PATIENTS);
  return {
    patients,
    activeId: activeIdOf(patients, value.activeId),
    lastNumber: lastNumberOf(patients, value.lastNumber),
  };
};

export const isEmptyForm = (form: PatientForm): boolean =>
  form.weight === "" && form.years === "" && form.months === "";

/** Шат 2a-ийн нэг өвчтөний хэлбэр (`dosage.patient.v1`) → нэг өвчтөн. */
const migrateV1 = (raw: string | null): PatientsState => {
  const form = parsePatientForm(raw);
  if (isEmptyForm(form)) return NO_PATIENTS;
  return { patients: [{ ...newPatient("p1", form), number: 1 }], activeId: "p1", lastNumber: 1 };
};

const parseJson = (raw: string | null): unknown => {
  try {
    return JSON.parse(raw ?? "null");
  } catch {
    return null;
  }
};

/**
 * Хадгалсан утгаас сэргээнэ. v2 байхгүй бол хуучин v1-ийг шилжүүлнэ.
 * Эвдэрсэн утга → хоосон: буруу жин сэргээхээс хоосон нь аюулгүй.
 */
export const parsePatients = (rawV2: string | null, rawV1: string | null): PatientsState => {
  const value = parseJson(rawV2);
  return isRecord(value) ? fromRecord(value) : migrateV1(rawV1);
};

export const activeOf = (state: PatientsState): StoredPatient | undefined =>
  state.patients.find((patient) => patient.id === state.activeId);

export function newPatient(id: string, form: PatientForm = EMPTY_FORM): StoredPatient {
  return { id, number: 0, label: "", form, drugIds: [], choices: NO_CHOICES, burns: NO_BURNS };
}

/** Эмээ эхэлж сонгоход үүсдэг, жин, нас, шошго нь хараахан бөглөгдөөгүй өвчтөн. */
export const isDraft = (patient: StoredPatient): boolean => patient.label === "" && isEmptyForm(patient.form);

/** Идэвхтэй БА бөглөгдсөн өвчтөн — жингүй ноорогийг «одоогийн өвчтөн» гэж харуулахгүй. */
export const filledActiveOf = (state: PatientsState): StoredPatient | undefined => {
  const active = activeOf(state);
  return active && !isDraft(active) ? active : undefined;
};

export const isFull = (state: PatientsState): boolean => state.patients.length >= MAX_PATIENTS;

/** Нэмж, дугаар олгож, идэвхтэй болгоно. 6 хүрсэн бол null — ХЭЗЭЭ Ч өөр өвчтөнийг дарахгүй. */
export const addPatient = (state: PatientsState, patient: StoredPatient): PatientsState | null => {
  if (isFull(state)) return null;
  const number = state.lastNumber + 1;
  return { patients: [...state.patients, { ...patient, number }], activeId: patient.id, lastNumber: number };
};

export type PatientChange = Partial<Omit<StoredPatient, "id" | "number">>;

export const updatePatient = (
  state: PatientsState,
  id: string,
  change: PatientChange,
): PatientsState => ({
  ...state,
  patients: state.patients.map((patient) => (patient.id === id ? { ...patient, ...change } : patient)),
});

/** Идэвхтэйг устгавал дараагийнх (эсвэл өмнөх) нь идэвхтэй болно. */
export const removePatient = (state: PatientsState, id: string): PatientsState => {
  const index = state.patients.findIndex((patient) => patient.id === id);
  const patients = state.patients.filter((patient) => patient.id !== id);
  const neighbour = idAt(patients, Math.min(index, patients.length - 1));
  if (patients.length === 0) return NO_PATIENTS;
  return { ...state, patients, activeId: state.activeId === id ? neighbour : state.activeId };
};

export const setActive = (state: PatientsState, id: string): PatientsState =>
  hasId(state.patients, id) ? { ...state, activeId: id } : state;

/**
 * Идэвхтэй өвчтөнийг өөрчилнө. Өвчтөнгүй үед шинээр үүсгэнэ — эмч жин
 * оруулахаас өмнө эм сонгож болдог (одоогийн урсгал).
 */
export const changeActive = (
  state: PatientsState,
  change: PatientChange,
  newId: string,
): PatientsState => {
  const active = activeOf(state);
  if (active) return updatePatient(state, active.id, change);
  return addPatient(state, { ...newPatient(newId), ...change }) ?? state;
};

/** Шошго хоосон бол дугаараар: «Өвчтөн 2». */
export const labelOf = (patient: StoredPatient): string => patient.label || `Өвчтөн ${patient.number}`;

/**
 * Жин тооцоололд ордог хэлбэрээрээ, ҮРГЭЛЖ кг: «3.2 кг». Граммаар оруулсан
 * 3200-г «3200 кг» гэж харуулдаг байв (2026-12-18).
 */
export const weightTextOf = (patient: StoredPatient): string =>
  hasWeight(patient.form) ? `${weightKgOf(patient.form)} кг` : "жин оруулаагүй";
