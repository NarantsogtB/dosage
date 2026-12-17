import type { SourceRef } from "../../domain/source";

/**
 * Жирэмсний хяналтын үзлэгийн хуваарь — ЭМС-ын 2024 оны А/292 тушаалын
 * 2-р хавсралт, Хүснэгт 1 (PDF х. 7–10). Эмч (Natso) 2026-12-17-нд баталсан.
 * Текстийг эх сурвалжийн үгээр, товчлон бичсэн — шинэ үзлэг, шинжилгээ
 * нэмэхгүй.
 */

export interface AntenatalVisit {
  /** Үзлэгийн дугаар (№1–8). */
  readonly n: number;
  /** Эх сурвалж дээрх хугацаа, жишээ «≤10» эсвэл «39–40». */
  readonly weekLabel: string;
  /** Огноо тооцох долоо хоног. */
  readonly dueWeek: number;
  /** Энэ долоо хоног дуусахад үзлэг өнгөрсөнд тооцно. */
  readonly untilWeek: number;
  /** Эх барих эмэгтэйчүүдийн эмч үзэх (*тэмдэгтэй үзлэг). */
  readonly obgyn?: boolean;
  readonly exams: readonly string[];
  readonly tests: readonly string[];
  readonly byIndication?: readonly string[];
  /** 11–14 7/х-ийн хэт авиан (ISUOG 2023) — эмч 2026-12-17-нд нэмүүлсэн. */
  readonly screening?: readonly string[];
  readonly note?: string;
}

/**
 * А/292 зөвхөн «пренатал илрүүлэг 11–13+6» гэж заадаг. Шилэн хүзүүний зай,
 * хамрын ясыг ISUOG 2023-аас (Natso 2026-12-17 «Оруулах»).
 */
const FIRST_TRIMESTER_SCAN = [
  "Хугацаа: 11+0–14+0 7/х, CRL 45–84 мм",
  "Шилэн хүзүүний зай (NT): дунд сагиттал зүсэлтээр 3 удаа хэмжиж, хамгийн их утгыг авна; 95-р перцентилиас бага эсэхийг шалгана",
  "NT 3.5 мм-ээс их бол ургийн бүрхүүлээс сорьц авах (CVS) шинжилгээг зөвлөнө",
  "Хамрын яс: заавал биш, нэмэлт маркер. Дээрх арьснаас илүү цуурайтай харагдахгүй бол хөгжил дутуу эсвэл байхгүй гэж үзнэ",
  "NT-г зөвхөн бэлтгэгдсэн, чанарын хяналтад хамрагддаг мэргэжилтэн хэмжинэ",
] as const;

const BASE_EXAMS = ["Ерөнхий үзлэг", "Амин үзүүлэлт", "Биеийн жин"] as const;
const OBSTETRIC = "Эх барихын гадуур үзлэг";

export const ANTENATAL_VISITS: readonly AntenatalVisit[] = [
  {
    n: 1,
    weekLabel: "≤10",
    dueWeek: 10,
    untilWeek: 10,
    exams: [...BASE_EXAMS, "Биеийн өндөр (БЖИ)", "Ам, шүд", "Хөх", "Толин үзлэг", "Үтрээний үзлэг"],
    tests: [
      "Цусны бүлэг, резус",
      "Цусны ерөнхий шинжилгээ",
      "Шээсний ерөнхий шинжилгээ",
      "Элэгний B, C вирус",
      "Тэмбүү, ХДХВ (хурдавчилсан; эерэг бол баталгаажуулна)",
      "Үтрээний наацын шинжилгээ",
      "Пренатал илрүүлэг — 11–13+6 7/х",
      "Шээсэнд нян илрүүлэх — 12–16 7/х",
    ],
    byIndication: [
      "Биохими",
      "Бамбай булчирхайн даавар",
      "Умайн хүзүүний эсийн шинжилгээ",
      "TORCH",
      "Элэгний D вирус",
      "Манас таталтын урьдлыг илрүүлэх",
      "Пренатал оношилгоо",
    ],
    screening: FIRST_TRIMESTER_SCAN,
    note: "40 минутаас багагүй. Өндөр эрсдэл, хүчирхийлэл, сүрьеэгийн асуумж (3-р хавсралт).",
  },
  {
    n: 2,
    weekLabel: "20",
    dueWeek: 20,
    untilWeek: 20,
    obgyn: true,
    exams: [...BASE_EXAMS],
    tests: ["Ургийн бүтцийн хэт авиан — 18–22 7/х"],
  },
  {
    n: 3,
    weekLabel: "24",
    dueWeek: 24,
    untilWeek: 24,
    exams: [...BASE_EXAMS, "Ам, шүд"],
    tests: ["Өлөн үеийн цусан дахь сахарын хэмжээ"],
  },
  {
    n: 4,
    weekLabel: "28",
    dueWeek: 28,
    untilWeek: 28,
    exams: [...BASE_EXAMS, `${OBSTETRIC} (байрлал, янз, түрүүлсэн хэсэг)`],
    tests: ["Тэмбүүгийн сорил давтана", "Хэт авиан"],
    byIndication: ["Чихрийн шижингийн эрсдэл өндөр бол сахарын ачааллын сорил"],
  },
  {
    n: 5,
    weekLabel: "32",
    dueWeek: 32,
    untilWeek: 32,
    obgyn: true,
    exams: [...BASE_EXAMS, OBSTETRIC],
    tests: ["Цусны ерөнхий шинжилгээ", "Шээсний ерөнхий шинжилгээ", "Үтрээ, умайн хүзүүний түрхэцийн нойтон шинжилгээ (МАЗОК)", "Хэт авиан"],
    note: "Жирэмсний амралт олгоно (солилцох хуудсыг олгоно).",
  },
  {
    n: 6,
    weekLabel: "36",
    dueWeek: 36,
    untilWeek: 36,
    exams: [...BASE_EXAMS, "Ам, шүд", "Хөх", OBSTETRIC],
    tests: ["B бүлгийн стрептококкийн халдвар илрүүлэх шинжилгээ"],
    note: "Төрүүлэх газрыг товлоно.",
  },
  {
    n: 7,
    weekLabel: "38",
    dueWeek: 38,
    untilWeek: 38,
    exams: [...BASE_EXAMS, "Хөх", OBSTETRIC],
    tests: ["Хэт авиан"],
    byIndication: ["Кесар мэс заслаар төрөхөөр төлөвлөсөн бол шаардлагатай шинжилгээ"],
    note: "Төрөх бэлтгэлийг хийнэ.",
  },
  {
    n: 8,
    weekLabel: "39–40",
    dueWeek: 39,
    untilWeek: 40,
    exams: [...BASE_EXAMS, "Хөх", OBSTETRIC],
    tests: [],
    byIndication: ["Шаардлагатай тохиолдолд холбогдох шинжилгээ"],
    note: "Төрөлтөд бэлтгэгдсэн байдлыг үнэлнэ.",
  },
];

/** А/292, Хүснэгт 1-ийн тайлбар: 41 7/х хүрвэл эмнэлэгт хэвтүүлнэ. */
export const ADMIT_AT_WEEK = 41;

/** Хожуу хяналтад орсон үед — Хүснэгт 1-ийн ***тайлбар. */
export const LATE_BOOKING_NOTE =
  "Хяналтад эрт ороогүй бол анхны үзлэгийн заавал хийх шинжилгээг тухайн хугацаанд бүрэн хийнэ.";

export const ANTENATAL_SOURCES: Readonly<Record<"schedule" | "notes" | "obgyn", SourceRef>> = {
  schedule: {
    sourceId: "mn-moh-a292-2024",
    locator: "2-р хавсралт, Хүснэгт 1, №1–№8 (PDF х. 7–10)",
    quotedValue:
      "Анхны үзлэг (≤10 долоо хоногтойд) … 20 долоо хоног … 24 … 28 … 32 … 36 … 38 … 39-40 долоо хоног",
  },
  notes: {
    sourceId: "mn-moh-a292-2024",
    locator: "2-р хавсралт, Хүснэгт 1, ***Тайлбар (PDF х. 10)",
    quotedValue:
      "Жирэмсний хяналтад эрт ороогүй тохиолдолд тухайн тээлтийн хугацаанд нь анхны үзлэгийн үед " +
      "заавал хийх шинжилгээг бүрэн хийнэ. … Жирэмсний 41 долоо хоног хүрсэн бол эмнэлэгт " +
      "хэвтүүлж, төрүүлэх арга хэмжээ авна.",
  },
  obgyn: {
    sourceId: "mn-moh-a292-2024",
    locator: "2-р хавсралт, Хүснэгт 1, №2 ба №5 «Үзлэгийн зорилго» (PDF х. 8–9)",
    quotedValue: "*Эх барих эмэгтэйчүүдийн эмч үзлэг хийж, зөвлөгөө өгнө",
  },
};

/** 11–14 7/х-ийн хэт авиан: ISUOG Practice Guidelines (updated) 2023. */
export const SCAN_SOURCES: Readonly<Record<"timing" | "technique" | "nt95" | "cvs" | "nasalBone", SourceRef>> = {
  timing: {
    sourceId: "isuog-11-14wk-2023",
    locator: "Recommendations — gestational age (х. 127, 129)",
    quotedValue: "pregnancy should be dated by measurement of CRL … between 45 and 84 mm",
  },
  technique: { sourceId: "isuog-11-14wk-2023", locator: "Nuchal translucency — measurement (х. 134–135)" },
  nt95: {
    sourceId: "isuog-11-14wk-2023",
    locator: "Table 1 (х. 130)",
    quotedValue: "Confirm whether nuchal translucency thickness < 95th percentile",
  },
  cvs: {
    sourceId: "isuog-11-14wk-2023",
    locator: "Table 3 (х. 136)",
    quotedValue: "CVS if NT > 3.5 mm or anomalies at ultrasound; otherwise, cfDNA",
  },
  nasalBone: {
    sourceId: "isuog-11-14wk-2023",
    locator: "Nasal bone (х. 135–136)",
    quotedValue:
      "If the nasal bone cannot be demonstrated to be more echogenic than the skin above, then it is deemed hypoplastic or absent.",
  },
};
