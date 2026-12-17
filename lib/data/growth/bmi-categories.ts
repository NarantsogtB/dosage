import type { SourceRef } from "../../domain/source";

/**
 * БЖИ-ийн ангиллын босгууд. ӨГӨГДӨЛ — эмч (Натсо) батлахаас өмнө эцсийн биш.
 *
 * Насанд хүрэгч: БЖИ (кг/м²) `min`-ээс их буюу тэнцүү бол тухайн ангилал.
 * Хүүхэд: z-оноо `gt`-ээс их, эсвэл `lt`-ээс бага бол тухайн ангилал;
 * жагсаалтын эхний таарсан мөр хүчинтэй.
 */

export type BmiTone = "normal" | "low" | "high";

export interface AdultBand {
  readonly min: number;
  readonly labelMn: string;
  readonly tone: BmiTone;
}

export interface ZBand {
  readonly op: "gt" | "lt";
  readonly z: number;
  readonly labelMn: string;
  readonly tone: BmiTone;
}

/** Жагсаалтад таарахгүй бол (−2 ≤ z ≤ +1 гэх мэт). */
export const NORMAL_LABEL_MN = "Хэвийн";

/** WHO TRS 894 (2000), Table 2.1; WHO fact sheet (2026): ≥25 илүүдэл, ≥30 таргалалт. */
export const ADULT_BANDS: readonly AdultBand[] = [
  { min: 40, labelMn: "Таргалалт III зэрэг", tone: "high" },
  { min: 35, labelMn: "Таргалалт II зэрэг", tone: "high" },
  { min: 30, labelMn: "Таргалалт I зэрэг", tone: "high" },
  { min: 25, labelMn: "Илүүдэл жин", tone: "high" },
  { min: 18.5, labelMn: NORMAL_LABEL_MN, tone: "normal" },
  { min: 0, labelMn: "Жингийн дутагдал", tone: "low" },
];

export const ADULT_SOURCES: readonly SourceRef[] = [
  {
    sourceId: "who-trs-894-2000",
    locator: "Table 2.1 Classification of adults according to BMI",
    quotedValue: "<18.5; 18.5–24.9; 25.0–29.9; 30.0–34.9; 35.0–39.9; ≥40.0",
  },
  {
    sourceId: "who-obesity-factsheet-2026",
    locator: "Key facts / Adults",
    quotedValue: "overweight is a BMI greater than or equal to 25; obesity is a BMI greater than or equal to 30",
  },
];

/** 0–60 сар. WHO Training Course on Child Growth Assessment, Module C. */
export const UNDER5_BANDS: readonly ZBand[] = [
  { op: "lt", z: -3, labelMn: "Хүнд туралт", tone: "low" },
  { op: "lt", z: -2, labelMn: "Туралт", tone: "low" },
  { op: "gt", z: 3, labelMn: "Таргалалт", tone: "high" },
  { op: "gt", z: 2, labelMn: "Илүүдэл жин", tone: "high" },
  { op: "gt", z: 1, labelMn: "Илүүдэл жингийн эрсдэлтэй", tone: "high" },
];

export const UNDER5_SOURCES: readonly SourceRef[] = [
  {
    sourceId: "who-growth-training-c-2008",
    locator: "Module C, «Interpreting growth indicators» — BMI-for-age хүснэгт",
    quotedValue: "Above 3 obese; above 2 overweight; above 1 possible risk of overweight; below −2 wasted; below −3 severely wasted",
  },
  {
    sourceId: "who-obesity-factsheet-2026",
    locator: "Children under 5 years of age",
    quotedValue: "overweight is weight-for-height greater than 2 SD … obesity … greater than 3 SD",
  },
];

/** 61–228 сар. WHO Growth Reference 2007; WHO fact sheet (2026). */
export const SCHOOL_AGE_BANDS: readonly ZBand[] = [
  { op: "lt", z: -3, labelMn: "Хүнд туралт", tone: "low" },
  { op: "lt", z: -2, labelMn: "Туралт", tone: "low" },
  { op: "gt", z: 2, labelMn: "Таргалалт", tone: "high" },
  { op: "gt", z: 1, labelMn: "Илүүдэл жин", tone: "high" },
];

export const SCHOOL_AGE_SOURCES: readonly SourceRef[] = [
  {
    sourceId: "who-obesity-factsheet-2026",
    locator: "Children aged between 5–19 years",
    quotedValue: "overweight is BMI-for-age greater than 1 SD above the WHO Growth Reference median; obesity is greater than 2 SD",
  },
  {
    sourceId: "who-growthref-2007",
    locator: "Bull WHO 2007;85:660–667 — thinness <−2 SD, severe thinness <−3 SD",
  },
];
