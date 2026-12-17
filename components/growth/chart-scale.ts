import type { GrowthChart } from "@/lib/calculators/bmi/growth-chart";

/** Өсөлтийн графикийн тэнхлэг, хуваарь. Зөвхөн харуулалт — эмнэлзүйн тоо биш. */

export interface Tick {
  readonly value: number;
  readonly label: string;
}

export interface Range {
  readonly min: number;
  readonly max: number;
}

const MONTHS_PER_YEAR = 12;
const MONTH_STEP = 2;
const WIDE_SPAN = 120;
const STEPS = [0.5, 1, 2, 5, 10] as const;
const MAX_Y_TICKS = 8;

const between = (from: number, to: number, step: number): number[] => {
  const first = Math.ceil(from / step) * step;
  return Array.from({ length: Math.floor((to - first) / step) + 1 }, (_, i) => first + i * step);
};

type Span = Pick<GrowthChart, "from" | "to">;

const monthTicks = ({ from, to }: Span): Tick[] =>
  between(from, to, MONTH_STEP).map((m) => ({ value: m, label: String(m) }));

const yearTicks = ({ from, to }: Span, every: number): Tick[] =>
  between(from, to, MONTHS_PER_YEAR * every).map((m) => ({ value: m, label: String(m / MONTHS_PER_YEAR) }));

/** 0–24 сар: 2 сар тутам сараар; бусад нь жилээр (12 жилээс урт бол 2 жил тутам). */
export const xTicksOf = (span: Span): { ticks: Tick[]; unit: string } => {
  if (span.from === 0) return { ticks: monthTicks(span), unit: "сар" };
  return { ticks: yearTicks(span, span.to - span.from > WIDE_SPAN ? 2 : 1), unit: "нас" };
};

const valuesOf = (chart: GrowthChart): number[] => [
  ...chart.curves.flatMap((c) => c.points.map((p) => p[1])),
  chart.point[1],
];

const stepFor = (span: number): number => STEPS.find((s) => span / s <= MAX_Y_TICKS) ?? STEPS[STEPS.length - 1];

/** Муруй, цэгийг багтаах «гоё» Y муж ба хуваарь. */
export const yScaleOf = (chart: GrowthChart): { range: Range; ticks: Tick[] } => {
  const values = valuesOf(chart);
  const step = stepFor(Math.max(...values) - Math.min(...values));
  const range = { min: Math.floor(Math.min(...values) / step) * step, max: Math.ceil(Math.max(...values) / step) * step };
  const ticks = between(range.min, range.max, step).map((v) => ({ value: v, label: String(v) }));
  return { range, ticks };
};

/** [min,max] → [a,b] шугаман хувиргалт. */
export const linear = (domain: Range, a: number, b: number) => (v: number): number =>
  a + ((v - domain.min) / (domain.max - domain.min)) * (b - a);
