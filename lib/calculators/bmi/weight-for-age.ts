import type { Lms, LmsRow, Sex } from "../../domain/growth";
import type { SourceRef } from "../../domain/source";
import type { BmiTone, ZBand } from "../../data/growth/bmi-categories";
import { UNDER5_WFA_BANDS, UNDER5_WFA_SOURCES, WFA_HIGH_Z } from "../../data/growth/weight-for-age-categories";
import * as WHO from "../../data/growth/who-weight-for-age";
import { normalCdf, restrictedZ } from "./lms";

/**
 * Жин-нас (ДЭМБ). Нас бүхэл САР-аар, интерполяцгүй. 0–60 сар: WHO 2006
 * стандарт (ангилалтай), 61–120 сар: WHO 2007 лавлах (ангилалгүй — ДЭМБ босго
 * тогтоогоогүй). 120 сараас дээш жин-насны лавлах байхгүй.
 */

export const WFA_MAX_MONTHS = 120;

interface Segment {
  readonly toMonth: number;
  readonly tables: Readonly<Record<Sex, readonly LmsRow[]>>;
  readonly bands: readonly ZBand[];
  readonly sources: readonly SourceRef[];
  readonly reference: string;
}

const SEGMENTS: readonly Segment[] = [
  {
    toMonth: 60,
    tables: { male: WHO.WHO_WFA_BOYS_0_5, female: WHO.WHO_WFA_GIRLS_0_5 },
    bands: UNDER5_WFA_BANDS,
    sources: [{ sourceId: "who-mgrs-2006", locator: "Weight-for-age, Birth to 5 years (z-scores), LMS" }, ...UNDER5_WFA_SOURCES],
    reference: "ДЭМБ-ын хүүхдийн өсөлтийн стандарт (2006)",
  },
  {
    toMonth: WFA_MAX_MONTHS,
    tables: { male: WHO.WHO_WFA_BOYS_5_10, female: WHO.WHO_WFA_GIRLS_5_10 },
    bands: [],
    sources: [{ sourceId: "who-growthref-2007", locator: "Weight-for-age 5 to 10 years (z-scores), LMS" }],
    reference: "ДЭМБ-ын 5–10 насны өсөлтийн лавлах (2007)",
  },
];

const segmentFor = (ageMonths: number): Segment | undefined => SEGMENTS.find((seg) => ageMonths <= seg.toMonth);

/** Жин-насны LMS. Хүснэгтийн гадна (0–120 бүхэл сараас гадна) бол undefined. */
export const weightLmsFor = (sex: Sex, ageMonths: number): Lms | undefined => {
  const row = segmentFor(ageMonths)?.tables[sex].find((r) => r[0] === ageMonths);
  return row && { l: row[1], m: row[2], s: row[3] };
};

export interface WeightForAgeResult {
  readonly z: number;
  readonly percentile: number;
  /** Ангилалгүй насанд (61–120 сар) эсвэл −2…+1 хооронд null. */
  readonly labelMn: string | null;
  readonly tone: BmiTone;
  /** 0–60 сар: ДЭМБ-ын ангиллын босготой; 61–120 сар: босгогүй. */
  readonly classified: boolean;
  /** z > +1 (ангилалтай насанд): жин-насаар биш, БЖИ-насаар дүгнэнэ. */
  readonly useBmi: boolean;
  readonly reference: string;
  readonly sources: readonly SourceRef[];
}

const matches = (band: ZBand, z: number): boolean => (band.op === "gt" ? z > band.z : z < band.z);

const classify = (bands: readonly ZBand[], z: number): Pick<WeightForAgeResult, "labelMn" | "tone"> => {
  const band = bands.find((b) => matches(b, z));
  return band ? { labelMn: band.labelMn, tone: band.tone } : { labelMn: null, tone: "normal" };
};

/** Ангилалтай насанд z > +1 бол БЖИ-насаар дүгнэнэ. */
const prefersBmi = (classified: boolean, z: number): boolean => classified && z > WFA_HIGH_Z;

const resolve = (sex: Sex, ageMonths: number): { seg: Segment; lms: Lms } | null => {
  const seg = segmentFor(ageMonths);
  const lms = weightLmsFor(sex, ageMonths);
  return seg && lms ? { seg, lms } : null;
};


/** Жин-насны z, перцентиль, ангилал (0–60 сар). Хүснэгтэд байхгүй нас, эсвэл жин ≤ 0 → null. */
export const weightForAge = (weightKg: number, sex: Sex, ageMonths: number): WeightForAgeResult | null => {
  const found = resolve(sex, ageMonths);
  if (!found || !(weightKg > 0)) return null;
  const z = restrictedZ(weightKg, found.lms);
  const { bands, reference, sources } = found.seg;
  const classified = bands.length > 0;
  const useBmi = prefersBmi(classified, z);
  return { z, percentile: 100 * normalCdf(z), ...classify(bands, z), classified, useBmi, reference, sources };
};
