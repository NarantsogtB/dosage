import type { Lms, LmsRow, Sex } from "../../domain/growth";
import type { SourceRef } from "../../domain/source";
import {
  NORMAL_LABEL_MN,
  SCHOOL_AGE_BANDS,
  SCHOOL_AGE_SOURCES,
  UNDER5_BANDS,
  UNDER5_SOURCES,
  type BmiTone,
  type ZBand,
} from "../../data/growth/bmi-categories";
import * as WHO from "../../data/growth/who-bmi-for-age";
import { normalCdf, restrictedZ } from "./lms";

/**
 * БЖИ-нас (ДЭМБ). Нас бүхэл САР-аар — хүснэгтийн тухайн сарын мөрийг шууд
 * авна (интерполяц хийхгүй). <24 сар: 0–2 (урт), 24–60: 2–5 (өндөр),
 * 61–228: 5–19 нас (WHO 2007).
 */

export const CHILD_MAX_MONTHS = 228;

interface Segment {
  readonly toMonth: number;
  readonly tables: Readonly<Record<Sex, readonly LmsRow[]>>;
  readonly bands: readonly ZBand[];
  readonly sources: readonly SourceRef[];
  readonly reference: string;
}

const UNDER5_REF = "ДЭМБ-ын хүүхдийн өсөлтийн стандарт (2006)";

const table = (sourceId: string, locator: string): SourceRef => ({ sourceId, locator });

const SEGMENTS: readonly Segment[] = [
  {
    toMonth: 23,
    tables: { male: WHO.WHO_BMI_BOYS_0_2, female: WHO.WHO_BMI_GIRLS_0_2 },
    bands: UNDER5_BANDS,
    sources: [table("who-mgrs-2006", "BMI-for-age, Birth to 2 years (z-scores), LMS"), ...UNDER5_SOURCES],
    reference: UNDER5_REF,
  },
  {
    toMonth: 60,
    tables: { male: WHO.WHO_BMI_BOYS_2_5, female: WHO.WHO_BMI_GIRLS_2_5 },
    bands: UNDER5_BANDS,
    sources: [table("who-mgrs-2006", "BMI-for-age, 2 to 5 years (z-scores), LMS"), ...UNDER5_SOURCES],
    reference: UNDER5_REF,
  },
  {
    toMonth: CHILD_MAX_MONTHS,
    tables: { male: WHO.WHO_BMI_BOYS_5_19, female: WHO.WHO_BMI_GIRLS_5_19 },
    bands: SCHOOL_AGE_BANDS,
    sources: [table("who-growthref-2007", "BMI-for-age 5–19 years (z-scores), LMS"), ...SCHOOL_AGE_SOURCES],
    reference: "ДЭМБ-ын 5–19 насны өсөлтийн лавлах (2007)",
  },
];

const segmentFor = (ageMonths: number): Segment | undefined =>
  SEGMENTS.find((seg) => ageMonths <= seg.toMonth);

/** Тухайн хүйс, бүхэл сарын LMS. Хүснэгтийн гадна бол undefined. */
export const lmsFor = (sex: Sex, ageMonths: number): Lms | undefined => {
  const row = segmentFor(ageMonths)?.tables[sex].find((r) => r[0] === ageMonths);
  return row && { l: row[1], m: row[2], s: row[3] };
};

const matches = (band: ZBand, z: number): boolean => (band.op === "gt" ? z > band.z : z < band.z);

export interface ChildBmiResult {
  readonly z: number;
  readonly percentile: number;
  readonly labelMn: string;
  readonly tone: BmiTone;
  readonly reference: string;
  readonly sources: readonly SourceRef[];
}

const NORMAL: Pick<ChildBmiResult, "labelMn" | "tone"> = { labelMn: NORMAL_LABEL_MN, tone: "normal" };

/** Зөвхөн label, tone буцаана — band-ийн босго `z` үр дүнгийн z-г дарахгүй. */
const classify = (seg: Segment, z: number): Pick<ChildBmiResult, "labelMn" | "tone"> => {
  const band = seg.bands.find((b) => matches(b, z)) ?? NORMAL;
  return { labelMn: band.labelMn, tone: band.tone };
};

const resolve = (sex: Sex, ageMonths: number): { seg: Segment; lms: Lms } | null => {
  const seg = segmentFor(ageMonths);
  const lms = lmsFor(sex, ageMonths);
  return seg && lms ? { seg, lms } : null;
};

/** БЖИ-насны z, перцентиль, ангилал. Хүснэгтэд байхгүй нас (0–228 бүхэл сараас гадна) → null. */
export const childBmi = (bmi: number, sex: Sex, ageMonths: number): ChildBmiResult | null => {
  const found = resolve(sex, ageMonths);
  if (!found) return null;
  const z = restrictedZ(bmi, found.lms);
  const { reference, sources } = found.seg;
  return { z, percentile: 100 * normalCdf(z), ...classify(found.seg, z), reference, sources };
};
