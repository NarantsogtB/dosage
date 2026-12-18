import type { FormulationAmount } from "../domain/calculation-result";
import type { SolidFormulation } from "../domain/formulation";
import { formatRange } from "./format-range";
import { formatTabletFraction } from "./format-tablet-fraction";
import { isMeasurable, wholeCountOf } from "./measurable";

const spanOf = (min: string, max: string): string => (min === max ? max : `${min}–${max}`);

const tabletSpan = (amount: FormulationAmount): string =>
  spanOf(formatTabletFraction(amount.min), formatTabletFraction(amount.max));

const capsuleSpan = (amount: FormulationAmount): string => {
  const whole = wholeCountOf(amount);
  return whole ? spanOf(`${whole.min}`, `${whole.max}`) : "";
};

const solidOf = (amount: FormulationAmount): SolidFormulation => amount.formulation as SolidFormulation;

const formatSolid = (amount: FormulationAmount): string => {
  const { divisible, unitMn } = solidOf(amount);
  return `${divisible ? tabletSpan(amount) : capsuleSpan(amount)} ${unitMn}`;
};

const DECIMALS = 10;
const decimal = (count: number): string => `${Math.round(count * DECIMALS) / DECIMALS}`;

/** Капсул: бодит харьцааг хэлж, шийдвэрийг эмчид үлдээнэ — «0.5 капсул — хуваагдахгүй». */
const unfitSolid = (amount: FormulationAmount): string => {
  const { divisible, unitMn } = solidOf(amount);
  return divisible
    ? "¼-ээс бага — тохиромжгүй"
    : `${spanOf(decimal(amount.min), decimal(amount.max))} ${unitMn} — хуваагдахгүй`;
};

/** 0 мл болж тоймлогдсон доод утгыг «<0.01» гэж. */
const volumeOf = (ml: number): string => (ml > 0 ? formatRange(ml, ml) : "<0.01");

const formatLiquid = (amount: FormulationAmount): string =>
  amount.min === amount.max || amount.min > 0
    ? `${formatRange(amount.min, amount.max)} мл`
    : `${volumeOf(amount.min)}–${volumeOf(amount.max)} мл`;

const dilute = (): string => "0.01 мл-ээс бага — шингэлнэ";
type Formatters = Record<FormulationAmount["formulation"]["kind"], (amount: FormulationAmount) => string>;
const UNMEASURABLE: Formatters = { liquid: dilute, powder: dilute, solid: unfitSolid };

/** Нунтаг: найруулсан шингэний мл + шилний тоо (Шат 6). */
const formatPowder = (amount: FormulationAmount): string =>
  `${formatLiquid(amount)} · ${amount.vials ?? 1} шил`;

const FORMATTERS: Formatters = { liquid: formatLiquid, powder: formatPowder, solid: formatSolid };

const formatMeasurable = (amount: FormulationAmount): string =>
  FORMATTERS[amount.formulation.kind](amount);

/**
 * Бэлдмэлийн хэмжээг "5 мл", "1½ шахмал" хэлбэрээр. Хэмжиж өгөх боломжгүй
 * бол тоо биш анхааруулга («¼-ээс бага — тохиромжгүй»).
 */
export const formatAmount = (amount: FormulationAmount): string =>
  isMeasurable(amount) ? formatMeasurable(amount) : UNMEASURABLE[amount.formulation.kind](amount);
