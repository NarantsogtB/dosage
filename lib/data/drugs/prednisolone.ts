import type { Drug } from "../../domain/drug";

/**
 * Prednisolone — Преднизолон
 *
 * ✅ Астмын дүрэм БАТАЛГААЖСАН — RCH Melbourne + Starship NZ нийцэв.
 *    Хоёулаа 1 мг/кг. Дээд хязгаар зөрүүтэй (50 vs 40) — conflictNote үз.
 * ✅ Ерөнхий дүрэм БАТАЛГААЖСАН (2026-10-30) — WHO Model Formulary for
 *    Children (2010): 1–2 мг/кг өдөрт 1 удаа (ердийн дээд 60 мг) + MSF
 *    Essential drugs (2023-09): 0.5–2 мг/кг (хоногт дээд 80 мг). Тун
 *    өөрчлөгдөөгүй; дээд 60 мг нь MSF-ийн 80-аас хатуу.
 */

export const prednisolone: Drug = {
  id: "prednisolone",
  inn: "Prednisolone",
  innMn: "Преднизолон",
  category: "corticosteroid",
  rules: [
    {
      id: "prednisolone-asthma",
      indication: {
        code: "asthma",
        labelMn: "Цочмог астма"
      },
      route: "oral",
      // 2026-12-18: 12 → 60 (эмч зөвшөөрсөн). Starship ≥5 нас, RCH ≥6 нас.
      ageMinMonths: 60,
      basis: {
        kind: "per_kg_per_dose",
        minMgPerKg: 1,
        maxMgPerKg: 1
      },
      frequency: "od",
      duration: {
        minDays: 2,
        maxDays: 3
      },
      caps: [
        {
          kind: "absolute",
          scope: "per_dose",
          maxMg: 40
        }
      ],
      sources: [
        {
          sourceId: "rch-melbourne-cpg",
          locator: "Acute asthma — Oral steroid dosing (flowchart), 2023-07",
          quotedValue: "Prednisolone 1 mg/kg (max 50 mg)"
        },
        {
          sourceId: "starship-nz",
          locator: "Acute asthma and wheeze — management",
          quotedValue: "oral prednisolone 1mg/kg (max 40mg), if age ≥5 years"
        }
      ],
      evidenceLevel: "C_international",
      conflictNote: "Дээд хязгаар: RCH 50 мг, Starship 40 мг — болгоомжтой 40 мг-ыг сонгов. Доод нас 5: Starship ≥5 нас, RCH ≥6 нас (эмчийн шийдвэр 2026-12-18)."
    },
    {
      id: "prednisolone-general",
      isDefault: true,
      indication: "general",
      route: "oral",
      // 2026-12-18: 0 → 1. WHO Formulary «Infant or Child»; нярайд эх сурвалжгүй.
      ageMinMonths: 1,
      basis: {
        kind: "per_kg_per_dose",
        minMgPerKg: 1,
        maxMgPerKg: 2
      },
      frequency: "od",
      caps: [
        {
          kind: "absolute",
          scope: "per_dose",
          maxMg: 60
        },
        {
          kind: "absolute",
          scope: "per_day",
          maxMg: 60
        }
      ],
      sources: [
        {
          sourceId: "who-formulary-children-2010",
          locator: "3 Antiallergics — Prednisolone, Dose (oral), p. 33",
          quotedValue: "Infant or Child 1–2 mg/kg once daily (usual maximum 60 mg), reducing after a few days if appropriate."
        },
        {
          sourceId: "msf-essential-drugs",
          locator: "PREDNISOLONE and PREDNISONE oral — Dosage (2023-09)",
          quotedValue: "Child and adult: 0.5 to 2 mg/kg once daily in the morning or in 2 divided doses (max. 80 mg daily)"
        }
      ],
      evidenceLevel: "C_international",
      conflictNote: "WHO Formulary 2010 1–2 мг/кг, дээд 60 мг; MSF 0.5–2 мг/кг, дээд 80 мг. Доод муж ба болгоомжтой 60 мг-ыг сонгов."
    }
  ],
  formulations: [
    {
      kind: "liquid",
      id: "5mg-5ml-0",
      labelMn: "5mg/5ml уусмал",
      mgPerMl: 1
    },
    {
      kind: "liquid",
      id: "15mg-5ml-1",
      labelMn: "15mg/5ml уусмал",
      mgPerMl: 3
    },
    {
      kind: "solid",
      id: "5mg-2",
      labelMn: "5mg таблет",
      mgPerUnit: 5,
      unitMn: "таблет",
      divisible: true
    },
    {
      kind: "solid",
      id: "25mg-3",
      labelMn: "25mg таблет",
      mgPerUnit: 25,
      unitMn: "таблет",
      divisible: true
    }
  ],
  warnings: [
    {
      level: "warn",
      messageMn: "Урт хугацаагаар хэрэглэхэд аажим тунг бууруулан зогсооно."
    },
    {
      level: "warn",
      messageMn: "Цусны чихрийн хэмжээ, цусны даралт хянах шаардлагатай."
    }
  ],
  contraindicationsMn: [],
  notesMn: "Астмын үед 2–3 хоног. RCH: 1–5 насны дунд зэргийн астмад стероид цээрлэнэ.",
  sources: [],
  lastReviewed: "1970-01-01",
  status: "active"
};
