import type { Drug } from "../../domain/drug";
import type { DosingRule } from "../../domain/dosing-rule";

/**
 * Metoclopramide — Метоклопрамид
 *
 * 🟡 ГАНЦ ЭХ СУРВАЛЖ (known-gap, 2026-11-03) — EMA Article 31 referral
 * (2013), Annex III: 1–18 насанд 0.1–0.15 мг/кг × 3 хүртэл, хоногт дээд
 * 0.5 мг/кг, <1 насанд хориглосон. Одоогийн тун (0.15 мг/кг × 3 = 0.45
 * мг/кг/хон, 1 наснаас, дээд 10/30 мг) таарна — өөрчлөөгүй.
 *
 * Эмчийн шийдвэр (2026-11-03): хүүхдийн эмнэлгийн заавар байхгүй тул
 * зохицуулагчийн (EMA) шошгыг эх сурвалжаар зөвшөөрөв (DECISIONS).
 * Хайсан: MSF (2024-02) — зөвхөн насанд хүрэгч; PCH, RCH — байхгүй;
 * WHO Formulary 2010 — насаар тогтмол мг (хуудсыг шалгаж иш татаагүй).
 *
 * ⚠️ EMA: хүүхдэд ХОЁРДУГААР сонголт (химийн эмчилгээний хожуу бөөлжилт,
 * мэс заслын дараах бөөлжилт), ≤5 хоног (мэс засал ≤48 цаг), тун хооронд
 * ≥6 цаг. Экстрапирамидын урвал хүүхдэд түгээмэл.
 *
 * 🔧 2026-11-10 (эмчийн засвар): бэлдмэл «5mg/5ml уусмал» (1 мг/мл) БУРУУ
 * байсан — Монголд худалдаалагддаг тарилгын уусмал 0.5% = 5 мг/мл, 2 мл
 * ампул (emonos.mn: «Метоклопрамид 0.5%-2мл No.5»; hpoint.mn/products/11607).
 * 10 мг шахмал мөн emonos-д байна. Анхааруулгын «5 мг/кг/өдөр» → EMA-ийн
 * 0.5 мг/кг/хон (10 дахин алдаа байсан).
 *
 * 🔧 2026-12-18 (эмчийн даалгавраар drugs.com ба Британийн эх сурвалжийг тулгав):
 *   - Сөөргөө (GERD) дүрмийг ХАСАВ. drugs.com өөрөө «хүүхдийн GERD-д FDA зөвшөөрөөгүй»
 *     гэдэг; MHRA, EMA энэ заалтад хэрэглэхээ больсон.
 *   - PONV: drugs.com-ийн 0.1–0.2 мг/кг × 6–8 цаг (20 кг-д хоногт 12 мг) нь хоногийн
 *     0.5 мг/кг-аас давдаг тул MHRA/EMA-ийн 0.1–0.15 мг/кг × 3 болгов, IV.
 *   - Бүх дүрэмд хоногийн 0.5 мг/кг хязгаарыг тоогоор тавив (өмнө нь зөвхөн бичиг).
 *
 * Үлдсэн: lastReviewed/reviewedBy (эмчийн хяналт), contraindicationsMn.
 */

const EMA = {
  sourceId: "ema-metoclopramide-referral-2013",
  locator: "Annex III, SmPC 4.2 — paediatric patients aged 1–18 years",
  quotedValue:
    "The recommended dose is 0.1 to 0.15 mg/kg body weight, repeated up to three times daily. " +
    "The maximum dose in 24 hours is 0.5 mg/kg body weight.",
} as const;

const MHRA = {
  sourceId: "mhra-metoclopramide-dsu",
  locator: "Advice for healthcare professionals — children aged 1–18 years; Dosing",
  quotedValue: "0.1–0.15 mg per kg bodyweight, repeated up to 3 times a day - the maximum dose in 24 hours is 0.5 mg per kg",
} as const;

/** MHRA, EMA: бүх хүүхдэд хоногт дээд 0.5 мг/кг. */
const DAILY_CAP = { kind: "per_kg", scope: "per_day", maxMgPerKg: 0.5 } as const;

const ponv: DosingRule = {
  id: "metoclopramide-ponv",
  indication: { code: "ponv", labelMn: "Мэс заслын дараах дотор муухайрах, бөөлжих" },
  route: "iv",
  ageMinMonths: 12,
  basis: { kind: "per_kg_per_dose", minMgPerKg: 0.1, maxMgPerKg: 0.15 },
  frequency: "tds",
  caps: [{ kind: "absolute", scope: "per_dose", maxMg: 10 }, DAILY_CAP],
  sources: [EMA, MHRA],
  evidenceLevel: "C_international",
  isDefault: false,
  conflictNote:
    "Хоёрдугаар сонголт, зөвхөн судсаар, ≤48 цаг (EMA). drugs.com 0.1–0.2 мг/кг-ийг 6–8 цаг тутам гэдэг — " +
    "хоногийн 0.5 мг/кг-аас давах тул аваагүй (2026-12-18).",
};

export const metoclopramide: Drug = {
  id: "metoclopramide",
  inn: "Metoclopramide",
  innMn: "Метоклопрамид",
  category: "antiemetic",
  rules: [
    {
      id: "metoclopramide-general",
      indication: "general",
      route: "oral_iv",
      ageMinMonths: 12,
      basis: {
        kind: "per_kg_per_dose",
        minMgPerKg: 0.15,
        maxMgPerKg: 0.15
      },
      frequency: "tds",
      caps: [
        {
          kind: "absolute",
          scope: "per_dose",
          maxMg: 10
        },
        {
          kind: "absolute",
          scope: "per_day",
          maxMg: 30
        },
        DAILY_CAP
      ],
      sources: [EMA, MHRA],
      evidenceLevel: "C_international",
      isDefault: true,
      conflictNote: "Эмчийн шийдвэр (2026-11-03): EMA-ийн шошгыг эх сурвалжаар зөвшөөрөв. EMA 0.1–0.15 мг/кг × 3, дээд 0.5 мг/кг/хон, <1 насанд хориглосон — одоогийн 0.15 мг/кг × 3 (0.45 мг/кг/хон), 1 наснаас таарна. EMA хүүхдэд хоёрдугаар сонголт, ≤5 хоног гэж хязгаарласан."
    },
    ponv
  ],
  formulations: [
    {
      kind: "liquid",
      id: "5mg-ml-0",
      labelMn: "5 мг/мл (0.5%) 2 мл ампул",
      mgPerMl: 5,
      routes: ["iv", "im"],
      availableInMn: true
    },
    {
      kind: "solid",
      id: "10mg-1",
      labelMn: "10mg таблет",
      mgPerUnit: 10,
      unitMn: "таблет",
      divisible: true,
      availableInMn: true
    }
  ],
  warnings: [
    {
      level: "warn",
      messageMn: "Экстрапирамидын урвал (дистони, акатизи) — хүүхэд, залуу насанд хамгийн их эрсдэлтэй."
    },
    {
      level: "warn",
      messageMn: "Хоногт 0.5 мг/кг-аас хэтрүүлэхгүй, ≤5 хоног, <1 насанд хориглоно. Сөөргөөнд хэрэглэхгүй (EMA, MHRA)."
    }
  ],
  contraindicationsMn: [],
  sources: [],
  lastReviewed: "1970-01-01",
  status: "active"
};
