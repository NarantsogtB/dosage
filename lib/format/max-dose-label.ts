import type { DosageOutcome } from "@/lib/domain/calculation-result";
import { roundDose } from "@/lib/engine/math/round-dose";
import { DOSE_UNIT_LABELS } from "./dose-unit-label";
import { dailyLimitMg } from "./max-dose-percent";

const TITLES = {
  per_dose: { open: "Нэг удаагийн дээд тунгийн", capped: "Нэг удаагийн дээд хязгаарт хязгаарлагдсан" },
  per_day: { open: "Хоногийн дээд тунгийн", capped: "Хоногийн дээд хязгаарт хязгаарлагдсан" },
} as const;

/** Хэмжүүрийн гарчиг — хязгаар нэг удаагийнх уу, хоногийнх уу. */
export const maxDoseTitle = (outcome: DosageOutcome): string => {
  const titles = TITLES[outcome.limitScope ?? "per_day"];
  return outcome.cappedAtMax ? titles.capped : titles.open;
};

/** Нэг удаагийн хязгаар: тунг тэр хязгаартай нь шууд харьцуулна. */
const perDoseDetail = (outcome: DosageOutcome, unit: string): string => {
  const limit = roundDose(outcome.limitMg);
  if (outcome.cappedAtMax) return `Тооцоолсон тун нэг удаад ${limit} ${unit} хязгаарт таслагдсан. «Яаж бодсон бэ?»-ээс дэлгэрэнгүйг үзнэ үү.`;
  return `${roundDose(outcome.perDose.maxMg)} / ${limit} ${unit} нэг удаад`;
};

/**
 * Тайлбарын мөр. Хоногийн хязгаарт НЭГЖИЙГ хоногоор жигдрүүлсэн хязгаарыг хэлнэ
 * (`dailyLimitMg`); нэг удаагийн хязгаарыг «хоногт» гэж бичихгүй.
 * Шинэ клиникийн тоо ГАРГААГҮЙ, бүгд engine-ийн гаралтаас.
 */
export const maxDoseDetail = (outcome: DosageOutcome): string => {
  const unit = DOSE_UNIT_LABELS[outcome.doseUnit];
  if (outcome.limitScope === "per_dose") return perDoseDetail(outcome, unit);
  const limit = roundDose(dailyLimitMg(outcome));
  if (outcome.cappedAtMax) return `Тооцоолсон тун өдөрт ${limit} ${unit} хязгаарт таслагдсан. «Яаж бодсон бэ?»-ээс дэлгэрэнгүйг үзнэ үү.`;
  return `${roundDose(outcome.perDay.maxMg)} / ${limit} ${unit} хоногт`;
};
