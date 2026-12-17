import type { SourceRef } from "../../domain/source";
import type { ZBand } from "./bmi-categories";

/**
 * Жин-насны (weight-for-age) z-оноогоор ангилах босго — ЗӨВХӨН 0–60 сар.
 * ДЭМБ 5–10 насны жин-насанд ангиллын босго тогтоогоогүй тул тэр насанд
 * зөвхөн z, перцентиль харуулна (ангилал зохиохгүй).
 * ӨГӨГДӨЛ — эмч (Натсо) батлахаас өмнө эцсийн биш.
 */

export const UNDER5_WFA_BANDS: readonly ZBand[] = [
  { op: "lt", z: -3, labelMn: "Жингийн хүнд дутагдал", tone: "low" },
  { op: "lt", z: -2, labelMn: "Жингийн дутагдал", tone: "low" },
];

/** z > +1 үед жин-насаар биш, БЖИ-насаар дүгнэхийг ДЭМБ зөвлөнө. */
export const WFA_HIGH_Z = 1;

export const UNDER5_WFA_SOURCES: readonly SourceRef[] = [
  {
    sourceId: "who-gho-underweight",
    locator: "GHO indicator 27, «Definition»",
    quotedValue: "weight-for-age <-2 standard deviation from the median of the World Health Organization (WHO) Child Growth Standards",
  },
  {
    sourceId: "who-emro-growth-monitoring-2023",
    locator: "p. 24, «Growth problems (0–5 years)», Weight-for-age багана",
    quotedValue: "Below -2: Underweight; Below -3: Severely underweight; Above 1/2/3: Better to use BMI-for-age",
  },
];
