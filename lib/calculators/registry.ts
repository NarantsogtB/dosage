/**
 * Тооцоолуурын НЭГ бүртгэл.
 *
 * Шинэ тооцоолуур нэмэхэд энд нэг мөр нэмнэ — nav (`components/nav/routes.ts`),
 * sitemap (`lib/site.ts`), analytics (`lib/analytics/events.ts`) эндээс уншина.
 *
 * React, дүрс зураг БАЙХГҮЙ: analytics schema серверт (`functions/api/e.ts`)
 * ч ажилладаг. Дүрсийг `components/nav/routes.ts` id-аар холбоно.
 */

export const CALCULATOR_GROUPS = ["dose", "fluids", "scores", "emergency", "reference"] as const;
export type CalculatorGroup = (typeof CALCULATOR_GROUPS)[number];

export interface CalculatorEntry {
  /** Analytics-ийн нэр. Өөрчилбөл хуучин өгөгдөл тасарна. */
  readonly id: string;
  readonly path: string;
  readonly labelMn: string;
  /** Доод навигацид багтах богино нэр. */
  readonly shortMn: string;
  readonly group: CalculatorGroup;
  /** Идэвхтэй өвчтөний жин, насаас уншдаг эсэх. Үгүй бол өөрийн оролттой (БЖИ г.м.). */
  readonly usesPatient: boolean;
  /** Sitemap-ийн эрэмбэ. */
  readonly priority: number;
}

export const CALCULATOR_REGISTRY = [
  {
    id: "dose",
    path: "/dose",
    labelMn: "Эмийн тун",
    shortMn: "Эмийн тун",
    group: "dose",
    usesPatient: true,
    priority: 0.9,
  },
  {
    id: "burns",
    path: "/burns",
    labelMn: "Түлэгдэлт",
    shortMn: "Түлэгдэлт",
    group: "fluids",
    usesPatient: true,
    priority: 0.9,
  },
  {
    id: "fluids",
    path: "/fluids",
    labelMn: "Шингэн",
    shortMn: "Шингэн",
    group: "fluids",
    usesPatient: true,
    priority: 0.9,
  },
  {
    id: "emergency",
    path: "/emergency",
    labelMn: "Яаралтай тусламж",
    shortMn: "Яаралтай",
    group: "emergency",
    usesPatient: true,
    priority: 0.8,
  },
  {
    id: "bmi",
    path: "/bmi",
    labelMn: "Биеийн жингийн индекс",
    shortMn: "БЖИ",
    group: "scores",
    usesPatient: false,
    priority: 0.8,
  },
  {
    id: "pregnancy",
    path: "/pregnancy",
    labelMn: "Жирэмсний хугацаа",
    shortMn: "Жирэмсэн",
    group: "scores",
    usesPatient: false,
    priority: 0.8,
  },
  {
    id: "guidelines",
    path: "/guidelines",
    labelMn: "Эмнэлзүйн заавар",
    shortMn: "Заавар",
    group: "reference",
    usesPatient: false,
    priority: 0.8,
  },
] as const satisfies readonly CalculatorEntry[];

export type CalculatorId = (typeof CALCULATOR_REGISTRY)[number]["id"];

const idOf = (entry: CalculatorEntry): string => entry.id;

/** Бүртгэлийн дарааллаар id-ууд. */
export const CALCULATOR_IDS = CALCULATOR_REGISTRY.map(idOf) as readonly CalculatorId[];
