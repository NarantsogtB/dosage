import type { CalculationResult } from "../domain/calculation-result";
import type { DosingRule } from "../domain/dosing-rule";
import type { Drug } from "../domain/drug";
import type { Patient } from "../domain/patient";
import { checkEligibility } from "./eligibility/check-eligibility";
import { computeDose } from "./compute-dose";
import { ineligible, wrapIneligible } from "./ineligible";
import { ageMismatchReason } from "./rule/age-mismatch-reason";
import { matchIndication } from "./rule/match-indication";
import { selectRule } from "./rule/select-rule";

export interface CalculationOptions {
  /** Хэрэглэх заалт. Заагаагүй бол үндсэн дүрэм сонгогдоно. */
  readonly indicationCode?: string;
}

const NO_RULE = "Энэ эмийг өвчтөний нас, жинд тохируулан тооцоолох дүрэм алга.";

/** Шалтгааныг хайж байсан (үндсэн) дүрмийн насаар тайлбарлана; үндсэнгүй бол бүгдээр. */
const expectedRules = (rules: readonly DosingRule[]): readonly DosingRule[] => {
  const defaults = rules.filter((rule) => rule.isDefault);
  return defaults.length > 0 ? defaults : rules;
};

const noRule = (drug: Drug, patient: Patient, indicationCode?: string): CalculationResult => {
  const candidates = expectedRules(drug.rules.filter((rule) => matchIndication(rule, indicationCode)));
  return ineligible("no_matching_rule", ageMismatchReason(candidates, patient) ?? NO_RULE);
};

const withMatchingRule = (
  drug: Drug,
  patient: Patient,
  indicationCode?: string,
): CalculationResult => {
  const rule = selectRule(drug, patient, indicationCode);
  return rule ? computeDose(drug, rule, patient) : noRule(drug, patient, indicationCode);
};

/**
 * Engine-ийн ГАНЦ нийтийн орц.
 *
 * Дараалал: эрх шалгах → дүрэм сонгох → тооцоолох.
 * Эмийн id-гаар салаалсан нөхцөл энд БАЙХГҮЙ. Бүх онцлог дүрэм нь
 * DosingRule болон DoseCap хэлбэрээр өгөгдөлд байрлана.
 */
export const calculateDosage = (
  drug: Drug,
  patient: Patient,
  options: CalculationOptions = {},
): CalculationResult => {
  const blocked = checkEligibility(patient);
  return blocked
    ? wrapIneligible(blocked)
    : withMatchingRule(drug, patient, options.indicationCode);
};
