"use client";

import { useState } from "react";
import { assessBmi, type BmiAssessment } from "@/lib/calculators/bmi/assess";
import { assessGrowth, type GrowthAssessment } from "@/lib/calculators/bmi/growth";
import { bmiKgM2 } from "@/lib/calculators/bmi/bmi";
import { useTrackOpened } from "@/components/analytics/use-track-opened";
import HeroChip from "@/components/v4/HeroChip";
import NoticeBox from "@/components/v4/NoticeBox";
import StandaloneScreen from "@/components/v4/StandaloneScreen";
import type { HeroData } from "@/components/v4/ToolHero";
import BmiForm from "./BmiForm";
import BmiResult from "./BmiResult";
import { EMPTY_BMI_FORM, ageMonthsOf, bmiInputOf, growthBaseOf, positive, type BmiForm as Form } from "./bmi-form";
import { ageText, bmiText, percentileText, zText } from "./bmi-format";

const UNIT = "кг/м²";

const chipsOf = (result: BmiAssessment) =>
  result.kind === "child" ? (
    <>
      <HeroChip>z {zText(result.z)}</HeroChip>
      <HeroChip>{percentileText(result.percentile)}-р перцентиль</HeroChip>
    </>
  ) : undefined;

const bareBmi = (form: Form): number | null => {
  const weight = positive(form.weight);
  const height = positive(form.height);
  return weight === null || height === null ? null : bmiKgM2(weight, height);
};

const heroOf = (form: Form, result: BmiAssessment | null): HeroData => {
  if (result) return { value: bmiText(result.bmi), unit: UNIT, label: result.labelMn, chips: chipsOf(result) };
  const bmi = bareBmi(form);
  if (bmi === null) return { value: "—", unit: UNIT, label: "Жин, өндөр оруулна уу" };
  return { value: bmiText(bmi), unit: UNIT, label: "Нас, хүйс оруулбал ангилал гарна" };
};

const captionOf = (form: Form): string => {
  const age = ageMonthsOf(form);
  return age === null ? "Биеийн жингийн индекс" : ageText(age);
};

const Empty = () => (
  <NoticeBox tone="plain" title="Хэрхэн ангилах вэ">
    <p>19 нас хүртэл ДЭМБ-ын БЖИ-насны хүснэгтээр z-оноо, перцентиль; түүнээс хойш насанд хүрэгчийн ангиллаар.</p>
    <p>10 нас хүртэл жин, нас, хүйс оруулахад ДЭМБ-ын жин-насны график гарна.</p>
  </NoticeBox>
);

const growthOf = (form: Form, result: BmiAssessment | null): GrowthAssessment | null => {
  const base = growthBaseOf(form);
  return base && assessGrowth({ ...base, bmi: result ? result.bmi : null });
};

const Results = ({ result, growth }: { readonly result: BmiAssessment | null; readonly growth: GrowthAssessment | null }) =>
  result || growth ? <BmiResult result={result} growth={growth} /> : <Empty />;

/** Биеийн жингийн индекс: насанд хүрэгч — ДЭМБ-ын ангилал, 0–19 нас — БЖИ-насны z/перцентиль. */
export default function BmiPage() {
  useTrackOpened("bmi");
  const [form, setForm] = useState<Form>(EMPTY_BMI_FORM);
  const input = bmiInputOf(form);
  const result = input && assessBmi(input);
  const growth = growthOf(form, result);
  return (
    <StandaloneScreen
      title="БЖИ"
      caption={captionOf(form)}
      hero={heroOf(form, result)}
      form={<BmiForm form={form} onChange={setForm} />}
      results={<Results result={result} growth={growth} />}
    />
  );
}
