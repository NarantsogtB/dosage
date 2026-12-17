import { ADULT_BANDS, type AdultBand } from "../../data/growth/bmi-categories";

const CM_PER_M = 100;

/** БЖИ = жин (кг) / өндөр (м)². Хүчингүй орц бол null — таамаглахгүй. */
export const bmiKgM2 = (weightKg: number, heightCm: number): number | null => {
  if (!(weightKg > 0) || !(heightCm > 0)) return null;
  const m = heightCm / CM_PER_M;
  return weightKg / (m * m);
};

/** Насанд хүрэгчийн ангилал (ДЭМБ, TRS 894). */
export const adultBand = (bmi: number): AdultBand =>
  ADULT_BANDS.find((band) => bmi >= band.min) ?? ADULT_BANDS[ADULT_BANDS.length - 1];
