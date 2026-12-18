import type { FormulationAmount } from "../domain/calculation-result";
import type { SolidFormulation } from "../domain/formulation";

/** ¼-ээс бага таблетыг хувааж өгөх боломжгүй. */
export const MIN_TABLET_FRACTION = 0.125;
/** Хөвөгч таслалын алдаа: 250 ÷ 250 = 0.9999… */
const EPSILON = 1e-6;

export interface WholeCount {
  readonly min: number;
  readonly max: number;
}

/** Хуваагдахгүй хэлбэрт (капсул) тунгийн мужид багтах БҮХЭЛ тоо; багтахгүй бол null. */
export const wholeCountOf = ({ min, max }: FormulationAmount): WholeCount | null => {
  const low = Math.max(1, Math.ceil(min - EPSILON));
  const high = Math.floor(max + EPSILON);
  return low <= high ? { min: low, max: high } : null;
};

const isSolidMeasurable = (amount: FormulationAmount, { divisible }: SolidFormulation): boolean =>
  divisible ? amount.max >= MIN_TABLET_FRACTION : wholeCountOf(amount) !== null;

/**
 * Хэмжиж өгөх боломжтой эсэх. Боломжгүй хэмжээг «¼ таблет», «0 мл» гэж
 * ХАРУУЛАХГҮЙ — ¼ нь бодит тунгаас олон дахин их, 0 нь «өгөхгүй» гэж
 * ойлгогдоно (эмчийн шийдвэр 2026-11-04). Капсулыг ½-ээр харуулахгүй (2026-12-18).
 */
export const isMeasurable = (amount: FormulationAmount): boolean =>
  amount.formulation.kind === "solid"
    ? isSolidMeasurable(amount, amount.formulation)
    : amount.max > 0;
