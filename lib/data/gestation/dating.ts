import type { SourceRef } from "../../domain/source";

/**
 * Жирэмсний хугацааг тогтоох тогтмолууд. ӨГӨГДӨЛ — эмч батлахаас өмнө эцсийн биш.
 */

/** ACOG CO 700: «the EDD is 280 days after the first day of the LMP». */
export const LMP_TO_EDD_DAYS = 280;

/** INTERGROWTH-21st: GA (хоног) = a + b·√CRL + c·CRL, CRL мм. */
export const INTERGROWTH_CRL = { a: 40.9041, b: 3.21585, c: 0.348956 } as const;

/**
 * CRL-ийн хүлээн авах муж (мм). Томьёо 15–95 мм-д хүчинтэй; ISUOG болон ACOG
 * 84 мм-ээс дээш бол CRL-ээр биш, бусад хэмжээсээр тогтооно.
 */
export const CRL_RANGE_MM = { min: 15, max: 84 } as const;

/** ISUOG: хамгийн найдвартай муж 45–84 мм — доош бол анхааруулга. */
export const CRL_PREFERRED_MIN_MM = 45;

/**
 * ACOG CO 700, Table 1: ЭХО-гоор тогтоосон хугацаа (хоног) `belowDays`-ээс
 * бага үед СТС-ийн хугацаатай зөрүү `maxDiffDays`-ээс ИХ бол ЭХО-гоор шинэчилнэ.
 */
export const REDATING_RULES: readonly { readonly belowDays: number; readonly maxDiffDays: number }[] = [
  { belowDays: 63, maxDiffDays: 5 },
  { belowDays: 112, maxDiffDays: 7 },
];

/**
 * Оролтын хамгаалалт (эмнэлзүйн босго биш): СТС-ээс 44 долоо хоног (308 хоног)
 * өнгөрсөн бол огноо буруу оруулсан байх магадлалтай — тооцохгүй.
 */
export const MAX_GA_DAYS = 308;

export const DATING_SOURCES: Readonly<Record<"lmp" | "crl" | "redating" | "crlRange", SourceRef>> = {
  lmp: {
    sourceId: "acog-co-700-2017",
    locator: "Recommendations / Background",
    quotedValue: "By convention, the EDD is 280 days after the first day of the LMP",
  },
  crl: {
    sourceId: "intergrowth-crl-2014",
    locator: "Results — dating equation",
    quotedValue: "GA = 40.9041 + (3.21585 × CRL^0.5) + (0.348956 × CRL)",
  },
  redating: {
    sourceId: "acog-co-700-2017",
    locator: "Table 1",
    quotedValue: "≤8 6/7 wk: >5 days; 9 0/7 to 13 6/7 wk: >7 days; 14 0/7 to 15 6/7 wk: >7 days",
  },
  crlRange: {
    sourceId: "isuog-11-14wk-2023",
    locator: "Recommendations — gestational age",
    quotedValue: "pregnancy should be dated by measurement of CRL … between 45 and 84 mm",
  },
};
