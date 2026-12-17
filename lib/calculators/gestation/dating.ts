import {
  CRL_RANGE_MM,
  INTERGROWTH_CRL,
  LMP_TO_EDD_DAYS,
  MAX_GA_DAYS,
  REDATING_RULES,
} from "../../data/gestation/dating";
import { dayNumber, isoDate } from "./dates";

/**
 * Жирэмсний хугацаа.
 * - СТС (сүүлийн сарын тэмдгийн эхний өдөр): ТХ = СТС + 280 хоног (ACOG CO 700).
 * - CRL: INTERGROWTH-21st (Papageorghiou 2014), 15–84 мм.
 * - Шинэчлэх эсэх: ACOG CO 700 Table 1.
 */

export interface Dating {
  /** Өнөөдрийн хугацаа, бүхэл хоног. */
  readonly gaDays: number;
  /** Төрөх хугацаа "YYYY-MM-DD". */
  readonly edd: string;
}

const datingFromStart = (startDay: number, today: number): Dating | null => {
  const gaDays = today - startDay;
  if (gaDays < 0 || gaDays > MAX_GA_DAYS) return null;
  return { gaDays, edd: isoDate(startDay + LMP_TO_EDD_DAYS) };
};

/** Бүх огноо хүчинтэй бол өдрийн дугааруудыг, үгүй бол null. */
const parseAll = (...dates: readonly string[]): number[] | null => {
  const days = dates.map(dayNumber);
  return days.every((d) => d !== null) ? (days as number[]) : null;
};

/** СТС-ээр. Ирээдүйн эсвэл 44 7/х-оос хол огноо → null. */
export const datingFromLmp = (lmp: string, today: string): Dating | null => {
  const days = parseAll(lmp, today);
  return days && datingFromStart(days[0], days[1]);
};

const inCrlRange = (crlMm: number): boolean => crlMm >= CRL_RANGE_MM.min && crlMm <= CRL_RANGE_MM.max;

/** CRL (мм) → хэмжсэн өдрийн хугацаа, хоног (бутархай). Мужаас гадна → null. */
export const gaDaysFromCrl = (crlMm: number): number | null => {
  if (!inCrlRange(crlMm)) return null;
  const { a, b, c } = INTERGROWTH_CRL;
  return a + b * Math.sqrt(crlMm) + c * crlMm;
};

const fromScan = (gaAtScan: number, scan: number, now: number): Dating | null =>
  now < scan ? null : datingFromStart(scan - Math.round(gaAtScan), now);

/** ЭХО-гоор: хэмжсэн өдөр + CRL → өнөөдрийн хугацаа, ТХ. */
export const datingFromCrl = (crlMm: number, scanDate: string, today: string): Dating | null => {
  const ga = gaDaysFromCrl(crlMm);
  const days = parseAll(scanDate, today);
  if (ga === null || !days) return null;
  return fromScan(ga, days[0], days[1]);
};

export interface Redating {
  readonly diffDays: number;
  readonly maxDiffDays: number;
  /** true бол ЭХО-гийн хугацааг баримтална. */
  readonly useUltrasound: boolean;
}

/** ACOG: СТС ба ЭХО-гийн хугацааны зөрүүгээр аль нь хүчинтэйг шийднэ. */
export const redating = (lmpGaDays: number, usGaDays: number): Redating | null => {
  const rule = REDATING_RULES.find((r) => usGaDays < r.belowDays);
  if (!rule) return null;
  const diffDays = Math.abs(lmpGaDays - usGaDays);
  return { diffDays, maxDiffDays: rule.maxDiffDays, useUltrasound: diffDays > rule.maxDiffDays };
};

/** Хэмжсэн өдөр СТС-ээр тооцсон хугацааг CRL-ийнхтэй харьцуулна. */
export const compareAtScan = (lmp: string, crlMm: number, scanDate: string): Redating | null => {
  const ga = gaDaysFromCrl(crlMm);
  const days = parseAll(lmp, scanDate);
  if (ga === null || !days) return null;
  return redating(days[1] - days[0], Math.round(ga));
};
