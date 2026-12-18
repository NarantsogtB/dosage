import { describe, expect, it } from "vitest";
import { DRUGS } from "@/lib/data/drugs";
import type { Drug } from "@/lib/domain/drug";
import type { DosingRule } from "@/lib/domain/dosing-rule";

/** Нярайд (0 сар) тунтай байж БОЛОХ дүрмүүд — нэмэхдээ нярайн эх сурвалж заавал. */
const NEONATAL_ALLOWED = ["omeprazole-infant", "omeprazole-weightband", "paracetamol-neonate", "zinc-diarrhoea"];
const rulesOf = (drug: Drug) => drug.rules;
const isNeonatal = (rule: DosingRule) => rule.ageMinMonths === 0;
const idOf = (rule: DosingRule) => rule.id;

describe("0 сараас тун гаргадаг дүрэм", () => {
  it("зөвхөн нярайн эх сурвалжтай эмүүд", () => {
    expect(DRUGS.flatMap(rulesOf).filter(isNeonatal).map(idOf).sort()).toEqual(NEONATAL_ALLOWED);
  });
});
