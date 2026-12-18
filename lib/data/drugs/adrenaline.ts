import type { Drug } from "../../domain/drug";

/**
 * Adrenaline (epinephrine) — Адреналин
 *
 * ✅ 2026-11-04 (Шат 7b): эмч баталсан — зүрх зогсолт IV/IO 10 мкг/кг (дээд
 * 1 мг); анафилакси IM 0.01 мг/кг (дээд 0.3 мг, <12 нас, MSF). Infusion
 * (мкг/кг/мин) энд ОРООГҮЙ.
 *
 * 🔧 2026-12-18 (эмчийн шийдвэр): Монголд ЗӨВХӨН 1 мг/мл (0.1%) ампул байдаг,
 * практикт мкг ба хувиар ярьдаг. Тиймээс IV/IO мөр нь «0.1 мг/мл ампул» биш,
 * 1 мг/мл ампулыг 10 дахин шингэлсэн уусмал (RCH: 1 мл + 9 мл 0.9% NaCl).
 * ➕ Мөн өдөр (эмчийн шийдвэр): ампулын хэмжээнээс хамаарч шингэлэх эсэхээ эмч
 * шийддэг тул IV/IO-д шингэлсэн, шингэлээгүй хоёр хувилбарыг ХАМТ харуулна.
 * Тун (мкг) ижил, зөвхөн мл өөр. Анхдагч нь шингэлсэн (RCH).
 * Хувь: 1 мг/мл = 0.1%, 0.1 мг/мл = 0.01%.
 */

const RCH_RESUSCITATION = {
  sourceId: "rch-melbourne-resuscitation",
  locator: "Resuscitation — Drugs (Last updated December 2025)",
  quotedValue: "Adrenaline (1:10,000) 10 microg/kg = 0.1 mL/kg IV/IM/intraosseous (max 1 mg)",
} as const;

const RCH_DILUTION = {
  sourceId: "rch-melbourne-adrenaline-bolus",
  locator: "Adrenaline and Fluid bolus administration in Resuscitation — Dose (1:1000 ampoule)",
  quotedValue: "diluting with 9mL 0.9% Sodium Chloride for injection so 0.1mL/kg dosage (10mcg/kg)",
} as const;

export const adrenaline: Drug = {
  id: "adrenaline",
  inn: "Adrenaline",
  innMn: "Адреналин",
  category: "emergency",
  rules: [
    {
      id: "adrenaline-cardiac-arrest",
      indication: { code: "cardiac_arrest", labelMn: "Зүрх зогсолт" },
      route: "iv_io",
      ageMinMonths: 1,
      doseUnit: "mcg",
      basis: { kind: "per_kg_per_dose", minMgPerKg: 10, maxMgPerKg: 10 },
      frequency: "stat",
      caps: [{ kind: "absolute", scope: "per_dose", maxMg: 1000 }],
      sources: [
        {
          sourceId: "msf-paediatric-care-2024",
          locator: "Cardiopulmonary resuscitation — Advanced life support, p. 34",
          quotedValue: "Administer epinephrine IV/IO: 10 micrograms/kg every 3 to 5 minutes",
        },
        RCH_RESUSCITATION,
        RCH_DILUTION,
      ],
      evidenceLevel: "C_international",
      isDefault: true,
      conflictNote: "3–5 минут тутам давтана (MSF). Дээд 1 мг нэг тунд (RCH).",
    },
    {
      id: "adrenaline-anaphylaxis",
      indication: { code: "anaphylaxis", labelMn: "Анафилакси" },
      route: "im",
      ageMinMonths: 1,
      ageMaxMonths: 143,
      doseUnit: "mcg",
      basis: { kind: "per_kg_per_dose", minMgPerKg: 10, maxMgPerKg: 10 },
      frequency: "stat",
      caps: [{ kind: "absolute", scope: "per_dose", maxMg: 300 }],
      sources: [
        {
          sourceId: "msf-paediatric-care-2024",
          locator: "Anaphylaxis — Management, p. 47",
          quotedValue:
            "Administer epinephrine IM: 0.01 mg/kg (1 mg/mL (1:1000) undiluted solution in 1 mL syringe) " +
            "single dose into the mid-anterolateral thigh (maximum dose of 0.3 mg for children < 12 years",
        },
        RCH_RESUSCITATION,
      ],
      evidenceLevel: "C_international",
      conflictNote:
        "Дээд хязгаар зөрүүтэй: MSF <12 насанд 0.3 мг (эмч баталсан), RCH 1 мг; " +
        "WHO Pocket Book 2013 тогтмол 0.15 мл (1:1000). Ташааны урд-гадна талд.",
    },
  ],
  formulations: [
    {
      kind: "liquid",
      id: "0.1mg-ml-0",
      labelMn: "0.1 мг/мл = 0.01% (1:10 000) шингэлсэн",
      mgPerMl: 0.1,
      preparationMn: "1 мг/мл ампул 1 мл + 0.9% NaCl 9 мл = 10 мл",
      routes: ["iv", "io"],
    },
    {
      kind: "liquid",
      id: "1mg-ml-1",
      labelMn: "1 мг/мл = 0.1% (1:1000) ампул",
      mgPerMl: 1,
      preparationMn: "Шингэлэхгүй, 1 мл тариураар",
      routes: ["iv", "io", "im"],
      availableInMn: true,
    },
  ],
  warnings: [
    {
      level: "warn",
      messageMn: "IV/IO-д шингэлсэн (0.1 мг/мл), шингэлээгүй (1 мг/мл) уусмалын мл 10 дахин ялгаатай. Тарихын өмнө аль нь болохыг шалгана. IM-д шингэлэхгүй.",
    },
  ],
  contraindicationsMn: [],
  sources: [],
  lastReviewed: "2026-11-04",
  status: "active",
};
