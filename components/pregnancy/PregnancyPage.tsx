"use client";

import { useState } from "react";
import { chooseDating, chosenDating, type DatingResult } from "@/lib/calculators/gestation/choose";
import { useTrackOpened } from "@/components/analytics/use-track-opened";
import { positive } from "@/components/bmi/bmi-form";
import HeroChip from "@/components/v4/HeroChip";
import NoticeBox from "@/components/v4/NoticeBox";
import NoteRow from "@/components/v4/NoteRow";
import StandaloneScreen from "@/components/v4/StandaloneScreen";
import type { HeroData } from "@/components/v4/ToolHero";
import PregnancyForm, { EMPTY_PREGNANCY_FORM, type PregnancyFormState } from "./PregnancyForm";
import PregnancyResult from "./PregnancyResult";
import { dateText, gaShort, localToday } from "./pregnancy-format";

const EMPTY_HERO: HeroData = { value: "—", unit: "7/х", label: "Сүүлийн сарын тэмдэг эсвэл CRL оруулна уу" };
const BASIS_MN = { lmp: "СТС-ээр", us: "ЭХО-гоор" } as const;

const heroOf = (result: DatingResult): HeroData => {
  const chosen = chosenDating(result);
  if (!chosen) return EMPTY_HERO;
  const { basis, dating } = chosen;
  return {
    value: gaShort(dating.gaDays),
    unit: "7/х",
    label: `Жирэмсний хугацаа өнөөдөр · ${BASIS_MN[basis]}`,
    chips: <HeroChip>Төрөх хугацаа {dateText(dating.edd)}</HeroChip>,
  };
};

const hasInput = (form: PregnancyFormState): boolean => Object.values(form).some((v) => v !== "");

const Invalid = () => (
  <NoteRow tone="warning">Огноо эсвэл CRL буруу байна: СТС өнөөдрөөс өмнө, 44 7/х дотор; CRL 15–84 мм; хэмжсэн өдөр өнөөдрөөс хойш биш.</NoteRow>
);

const Empty = () => (
  <NoticeBox tone="plain" title="Хэрхэн тооцох вэ">
    <p>СТС-ийн эхний өдөр + 280 хоног = төрөх хугацаа. Эхний 3 сарын ЭХО байвал CRL-ээр тооцоод, хоёрын зөрүүгээр аль нэгийг баримтална.</p>
  </NoticeBox>
);

const resultsOf = (form: PregnancyFormState, result: DatingResult) => {
  if (result.basis) return <PregnancyResult result={result} />;
  return hasInput(form) ? <Invalid /> : <Empty />;
};

/** Жирэмсний хугацаа ба төрөх хугацаа: СТС (ACOG) ба CRL (INTERGROWTH-21st). */
export default function PregnancyPage() {
  useTrackOpened("pregnancy");
  const [form, setForm] = useState<PregnancyFormState>(EMPTY_PREGNANCY_FORM);
  const result = chooseDating({ lmp: form.lmp, crlMm: positive(form.crl), scanDate: form.scanDate, today: localToday() });
  return (
    <StandaloneScreen
      title="Жирэмсний хугацаа"
      caption="Жирэмсний хугацаа (7 хоног + хоног)"
      hero={heroOf(result)}
      form={<PregnancyForm form={form} onChange={setForm} />}
      results={resultsOf(form, result)}
    />
  );
}
