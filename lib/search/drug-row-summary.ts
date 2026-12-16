import type { Drug } from "@/lib/domain/drug";
import type { DosingRule } from "@/lib/domain/dosing-rule";
import type { Indication } from "@/lib/domain/indication";
import { formatRange } from "@/lib/format/format-range";
import { DOSE_UNIT_LABELS } from "@/lib/format/dose-unit-label";
import { DEFAULT_DOSE_UNIT } from "@/lib/domain/dose-unit";

export const defaultRuleOf = (drug: Drug): DosingRule | undefined =>
  drug.rules.find((rule) => rule.isDefault) ?? drug.rules[0];

const indicationLabel = (rule: DosingRule): string =>
  rule.indication === "general" ? "Ерөнхий заалт" : rule.indication.labelMn;

const BASIS_SUFFIX: Partial<Record<DosingRule["basis"]["kind"], string>> = {
  per_kg_per_day: "кг/хон",
  per_kg_per_dose: "кг/тун",
};

/**
 * Нэгж/кг дүрмүүдэд л мужийг харуулна — жингийн муж/тогтмол тунд хамаагүй.
 * Нэгжийг дүрмийн `doseUnit`-ээс авна (мкг, мл г.м.) — «мг» гэж хатуу
 * бичвэл адреналин (10 мкг/кг) 1000 дахин их харагдана.
 */
const unitLabel = (rule: DosingRule): string =>
  DOSE_UNIT_LABELS[rule.doseUnit ?? DEFAULT_DOSE_UNIT];

const basisLabel = (rule: DosingRule): string | undefined => {
  const suffix = BASIS_SUFFIX[rule.basis.kind];
  if (!suffix || !("minMgPerKg" in rule.basis)) return undefined;
  return `${formatRange(rule.basis.minMgPerKg, rule.basis.maxMgPerKg)} ${unitLabel(rule)}/${suffix}`;
};

/**
 * Жагсаалтын мөрөнд харуулах нэг мөр тайлбар — "Заалт · мг/кг/хон".
 *
 * Үндсэн (`isDefault`) дүрмээс гаргана; байхгүй бол эхнийхээс. Энэ нь
 * ЗӨВХӨН урьдчилан харуулах зориулалттай — бодит тооцоолол өвчтөний
 * жин, нас, сонгосон заалтаас хамаарч өөр дүрэм сонгож болно
 * (`lib/engine/rule/match-indication.ts`-ыг үз).
 */
export const drugRowSummary = (drug: Drug): string | undefined => {
  const rule = defaultRuleOf(drug);
  return rule ? ruleSummary(rule) : undefined;
};

/** Нэг дүрмийн тайлбар — "Заалт · мг/кг/хон". Эмийн хуудас ч ашиглана. */
export const ruleSummary = (rule: DosingRule): string => {
  const basis = basisLabel(rule);
  return basis ? `${indicationLabel(rule)} · ${basis}` : indicationLabel(rule);
};

/**
 * Хайлтын мөрийн тайлбар: өвчнөөр олдсон бол таарсан заалт, эс бөгөөс
 * үндсэн дүрмийн тайлбар, түүнгүй бол кирилл нэр.
 */
export const searchRowDescription = (drug: Drug, matched?: Indication): string =>
  matched ? `Заалтаар: ${matched.labelMn}` : (drugRowSummary(drug) ?? drug.innMn);
