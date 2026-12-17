import type { Lms, Sex } from "../../domain/growth";
import { CHILD_MAX_MONTHS, lmsFor } from "./bmi-for-age";
import { sdValue } from "./lms";
import { WFA_MAX_MONTHS, weightLmsFor } from "./weight-for-age";

/**
 * Өсөлтийн графикийн өгөгдөл (зурахгүй — UI зурна). Насаар цонх сонгоно:
 * жин-нас 0–24 сар, 24–60 сар, 61–120 сар; түүнээс дээш БЖИ-нас 61–228 сар.
 * Муруй бүр нь тухайн сарын LMS-ээс SDk = M(1+L·S·k)^(1/L).
 */

export type GrowthIndicator = "weight" | "bmi";
export type ChartPoint = readonly [month: number, value: number];

export interface GrowthCurve {
  readonly z: number;
  readonly points: readonly ChartPoint[];
}

export interface GrowthChart {
  readonly indicator: GrowthIndicator;
  readonly from: number;
  readonly to: number;
  readonly curves: readonly GrowthCurve[];
  readonly point: ChartPoint;
}

export interface GrowthChartInput {
  readonly sex: Sex;
  readonly ageMonths: number;
  readonly weightKg: number;
  /** БЖИ-насны графикт (120 сараас дээш) хэрэгтэй. */
  readonly bmi: number | null;
}

interface Window {
  readonly indicator: GrowthIndicator;
  readonly from: number;
  readonly to: number;
}

const WINDOWS: readonly Window[] = [
  { indicator: "weight", from: 0, to: 24 },
  { indicator: "weight", from: 24, to: 60 },
  { indicator: "weight", from: 61, to: WFA_MAX_MONTHS },
  { indicator: "bmi", from: 61, to: CHILD_MAX_MONTHS },
];

/** Нас багтах эхний цонх: 24 сар → 0–24, 120 сар → 61–120. */
export const windowFor = (ageMonths: number): Window | undefined =>
  WINDOWS.find((w) => ageMonths >= w.from && ageMonths <= w.to);

export const CHART_Z = [-3, -2, -1, 0, 1, 2, 3] as const;

const LMS_OF: Record<GrowthIndicator, (sex: Sex, month: number) => Lms | undefined> = {
  weight: weightLmsFor,
  bmi: lmsFor,
};

const months = ({ from, to }: Window): number[] => Array.from({ length: to - from + 1 }, (_, i) => from + i);

const curveOf = (lmsRows: readonly (readonly [number, Lms])[], z: number): GrowthCurve => ({
  z,
  points: lmsRows.map(([month, lms]) => [month, sdValue(lms, z)] as const),
});

const lmsRowsOf = (win: Window, sex: Sex): (readonly [number, Lms])[] =>
  months(win).flatMap((month) => {
    const lms = LMS_OF[win.indicator](sex, month);
    return lms ? [[month, lms] as const] : [];
  });

const valueOf = (win: Window, input: GrowthChartInput): number | null =>
  win.indicator === "weight" ? input.weightKg : input.bmi;

const positiveOrNull = (value: number | null): number | null => (value !== null && value > 0 ? value : null);

const withValue = (win: Window, value: number | null) => (value === null ? null : { win, value });

const plottable = (win: Window | undefined, input: GrowthChartInput) =>
  win ? withValue(win, positiveOrNull(valueOf(win, input))) : null;

/** Насанд тохирох график. 228 сараас дээш, эсвэл БЖИ-гүй 120+ сар → null. */
export const growthChartFor = (input: GrowthChartInput): GrowthChart | null => {
  const found = plottable(windowFor(input.ageMonths), input);
  if (!found) return null;
  const rows = lmsRowsOf(found.win, input.sex);
  const curves = CHART_Z.map((z) => curveOf(rows, z));
  const { indicator, from, to } = found.win;
  return { indicator, from, to, curves, point: [input.ageMonths, found.value] };
};
