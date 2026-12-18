import type { CalculationResult, DosageOutcome, FormulationAmount } from "../domain/calculation-result";
import type { Drug } from "../domain/drug";
import type { Patient } from "../domain/patient";
import { FREQUENCY_LABELS } from "../data/labels/frequency-labels";
import { ROUTE_LABELS } from "../data/labels/route-labels";
import { formatDose } from "./format-dose";
import { isMeasurable } from "./measurable";
import { formulationLine } from "./primary-formulation-line";
import { reconstitutionText } from "./reconstitution";
import { selectedAmount } from "./selected-amount";

const MONTHS_PER_YEAR = 12;

const ageText = (months: number): string => {
  const years = Math.floor(months / MONTHS_PER_YEAR);
  const rest = months % MONTHS_PER_YEAR;
  if (years === 0) return `${rest} сар`;
  return rest === 0 ? `${years} нас` : `${years} нас ${rest} сар`;
};

const durationOf = ({ rule }: DosageOutcome): readonly string[] => {
  if (!rule.duration) return [];
  const { minDays, maxDays } = rule.duration;
  return [minDays === maxDays ? `${minDays} хоног` : `${minDays}–${maxDays} хоног`];
};

/** «Судсаар (IV)» → «судсаар (IV)» — товчлол хэвээр. */
const lowerFirst = (text: string): string => text.charAt(0).toLowerCase() + text.slice(1);

const headOf = (drug: Drug, outcome: DosageOutcome): string =>
  [
    `${drug.inn} — ${formatDose(outcome.perDose, outcome.doseUnit)}`,
    lowerFirst(ROUTE_LABELS[outcome.rule.route]),
    FREQUENCY_LABELS[outcome.frequency],
    ...durationOf(outcome),
  ].join(", ");

const reconstitutionLines = (amount: FormulationAmount): readonly string[] => {
  const text = reconstitutionText(amount);
  return text ? [`Найруулга: ${text}`] : [];
};

/** Хэмжиж өгөх боломжгүй хэлбэрийг жоронд БИЧИХГҮЙ («¼-ээс бага — тохиромжгүй»). */
const amountLines = (amount?: FormulationAmount): readonly string[] => {
  if (!amount || !isMeasurable(amount)) return [];
  return [formulationLine(amount), ...reconstitutionLines(amount)];
};

const indicationLines = ({ rule }: DosageOutcome): readonly string[] =>
  rule.indication === "general" ? [] : [`Заалт: ${rule.indication.labelMn}`];

/**
 * Нэг эмийн жор, мөр мөрөөр:
 *   Amoxicillin — 480 мг, амаар, өдөрт 2 удаа (12 цаг тутам), 3–5 хоног
 *   = 9.6 мл · 250 мг / 5 мл
 *   Заалт: Уушгины хатгаа (2–59 сар)
 * мл нь концентрацгүйгээр ХЭЗЭЭ Ч гарахгүй — өөр хүчтэй сироп олгоход алдаа гарна.
 */
export const prescriptionLines = (drug: Drug, outcome: DosageOutcome, formulationId?: string): readonly string[] => [
  headOf(drug, outcome),
  ...amountLines(selectedAmount(outcome, formulationId)),
  ...indicationLines(outcome),
];

export type Formulations = ReadonlyMap<string, string | undefined>;

/** Нэг эмийн хуулах текст. Тун гараагүй бол null. */
export const prescriptionOf = (drug: Drug, result?: CalculationResult, formulationId?: string): string | null =>
  result?.type === "dosage" ? prescriptionLines(drug, result.data, formulationId).join("\n") : null;

export interface PrescriptionInput {
  readonly drugs: readonly Drug[];
  readonly results: ReadonlyMap<string, CalculationResult>;
  readonly patient: Patient;
  readonly formulations: Formulations;
}

/** Бүх сонгосон эмийн хуулж болох текст. */
export const prescriptionText = ({ drugs, results, patient, formulations }: PrescriptionInput): string => {
  const blocks = drugs
    .map((drug) => prescriptionOf(drug, results.get(drug.id), formulations.get(drug.id)))
    .filter((text): text is string => text !== null);
  return [`${patient.weightKg} кг · ${ageText(patient.ageMonths)}`, ...blocks].join("\n\n");
};
