import type { Sex } from "../../domain/growth";
import type { SourceRef } from "../../domain/source";
import { ADULT_SOURCES, type BmiTone } from "../../data/growth/bmi-categories";
import { adultBand, bmiKgM2 } from "./bmi";
import { CHILD_MAX_MONTHS, childBmi, type ChildBmiResult } from "./bmi-for-age";

export interface BmiInput {
  readonly weightKg: number;
  readonly heightCm: number;
  /** Бүхэл сар. */
  readonly ageMonths: number;
  readonly sex: Sex;
}

export type BmiAssessment =
  | {
      readonly kind: "adult";
      readonly bmi: number;
      readonly labelMn: string;
      readonly tone: BmiTone;
      readonly sources: readonly SourceRef[];
    }
  | ({ readonly kind: "child"; readonly bmi: number } & ChildBmiResult);

const adult = (bmi: number): BmiAssessment => ({ kind: "adult", bmi, ...adultBand(bmi), sources: ADULT_SOURCES });

const child = (bmi: number, input: BmiInput): BmiAssessment | null => {
  const res = childBmi(bmi, input.sex, input.ageMonths);
  return res && { kind: "child", bmi, ...res };
};

/**
 * 228 сар (19 нас) хүртэл ДЭМБ-ын БЖИ-нас, түүнээс хойш насанд хүрэгчийн
 * ангилал. Хүчингүй орц бол null.
 */
export const assessBmi = (input: BmiInput): BmiAssessment | null => {
  const bmi = bmiKgM2(input.weightKg, input.heightCm);
  if (bmi === null) return null;
  return input.ageMonths > CHILD_MAX_MONTHS ? adult(bmi) : child(bmi, input);
};
