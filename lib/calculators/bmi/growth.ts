import type { SourceRef } from "../../domain/source";
import { growthChartFor, type GrowthChart, type GrowthChartInput } from "./growth-chart";
import { weightForAge, type WeightForAgeResult } from "./weight-for-age";

export interface GrowthAssessment {
  readonly chart: GrowthChart;
  /** Жин-насны үр дүн; БЖИ-насны графикт (120+ сар) null. */
  readonly weight: WeightForAgeResult | null;
  readonly sources: readonly SourceRef[];
}

const weightFor = (chart: GrowthChart, input: GrowthChartInput): WeightForAgeResult | null =>
  chart.indicator === "weight" ? weightForAge(input.weightKg, input.sex, input.ageMonths) : null;

const sourcesOf = (weight: WeightForAgeResult | null): readonly SourceRef[] => (weight ? weight.sources : []);

/** Насанд тохирох график + жин-насны z. Графикгүй нас/орц → null. */
export const assessGrowth = (input: GrowthChartInput): GrowthAssessment | null => {
  const chart = growthChartFor(input);
  if (!chart) return null;
  const weight = weightFor(chart, input);
  return { chart, weight, sources: sourcesOf(weight) };
};
