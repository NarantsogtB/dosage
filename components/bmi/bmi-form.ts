import type { Sex } from "@/lib/domain/growth";
import type { BmiInput } from "@/lib/calculators/bmi/assess";
import type { GrowthChartInput } from "@/lib/calculators/bmi/growth-chart";
import { normalizeDecimal } from "@/components/calculator/patient-form";

export interface BmiForm {
  readonly weight: string;
  readonly height: string;
  readonly years: string;
  readonly months: string;
  readonly sex: Sex | null;
}

export const EMPTY_BMI_FORM: BmiForm = { weight: "", height: "", years: "", months: "", sex: null };

const MONTHS_PER_YEAR = 12;
const WHOLE = /^\d+$/;

/** Эерэг тоо, эсвэл null. */
export const positive = (raw: string): number | null => {
  const value = Number(normalizeDecimal(raw));
  return raw !== "" && value > 0 ? value : null;
};

const whole = (raw: string): number | null => (WHOLE.test(raw) ? Number(raw) : null);

const inMonthRange = (value: number | null): number | null => (value !== null && value < MONTHS_PER_YEAR ? value : null);

/** Хоосон сар = 0; 0–11 бүхэл тоо. */
const monthsPart = (raw: string): number | null => inMonthRange(raw === "" ? 0 : whole(raw));

/** Нас бүхэл сараар: жил + сар (сар 0–11). Хоосон эсвэл буруу бол null. */
export const ageMonthsOf = (form: BmiForm): number | null => {
  const years = whole(form.years);
  const months = monthsPart(form.months);
  return years === null || months === null ? null : years * MONTHS_PER_YEAR + months;
};

interface Parsed {
  readonly weightKg: number | null;
  readonly heightCm: number | null;
  readonly ageMonths: number | null;
  readonly sex: Sex | null;
}

const isComplete = (parsed: Parsed): parsed is BmiInput => Object.values(parsed).every((v) => v !== null);

/** Ангилалд хэрэгтэй бүх орц бүрдсэн бол BmiInput. */
export const bmiInputOf = (form: BmiForm): BmiInput | null => {
  const parsed: Parsed = {
    weightKg: positive(form.weight),
    heightCm: positive(form.height),
    ageMonths: ageMonthsOf(form),
    sex: form.sex,
  };
  return isComplete(parsed) ? parsed : null;
};

/** Өсөлтийн графикт жин, нас, хүйс хангалттай (өндөр заавал биш). */
type GrowthBase = Omit<GrowthChartInput, "bmi">;
type Nullable<T> = { readonly [K in keyof T]: T[K] | null };

const isGrowthBase = (base: Nullable<GrowthBase>): base is GrowthBase => Object.values(base).every((v) => v !== null);

export const growthBaseOf = (form: BmiForm): GrowthBase | null => {
  const base = { weightKg: positive(form.weight), ageMonths: ageMonthsOf(form), sex: form.sex };
  return isGrowthBase(base) ? base : null;
};
