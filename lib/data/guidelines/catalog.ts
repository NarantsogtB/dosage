import type { Guideline } from "../../domain/guideline";

/**
 * Хайлтад орсон ЭМЯ-ны эмнэлзүйн заавар.
 *
 * Тушаалын дугаар, огноо, PDF-ийн холбоос: moh.gov.mn «Сайдын тушаал» архив
 * (2018: /laws/36, 2021: /laws/39), 2026-12-17-нд шалгасан. Текст нь Натсогийн
 * өгсөн PDF-ээс (`scripts/guidelines/import.ts`). Шинэ заавар: `docs/recipes/add-guideline.md`.
 */
export const GUIDELINES: readonly Guideline[] = [
  {
    id: "chronic-gastritis",
    title: "Ходоодны архаг үрэвслийн оношилгоо, эмчилгээний эмнэлзүйн заавар",
    order: "А/692",
    date: "2021-11-15",
    url: "https://moh.gov.mn/uploads/files/ade5ec1cd31b1076ebe1be01bf6a1c2b5b5a5cdc.pdf",
  },
  {
    id: "peptic-ulcer",
    title: "Ходоод, дээд гэдэсний шархлаа өвчний оношилгоо, эмчилгээний эмнэлзүйн заавар",
    order: "А/702",
    date: "2021-11-16",
    url: "https://moh.gov.mn/uploads/files/58b22bd8d436143ff0c0f124b0f16b7cabbd7300.pdf",
  },
  {
    id: "pneumonia-adult",
    title: "Уушгины хатгаа өвчний оношилгоо, эмчилгээний эмнэлзүйн заавар",
    order: "А/130",
    date: "2021-03-16",
    annex: "4-р хавсралт",
    url: "https://moh.gov.mn/uploads/files/4c3d2198a557feb7f4b9fbd0b82b9b993fdd2b5f.pdf",
  },
  {
    id: "hypertension-adult",
    title: "Насанд хүрэгсдийн артерийн гипертензийн эмнэлзүйн заавар",
    order: "А/286",
    date: "2018-07-17",
    url: "https://moh.gov.mn/uploads/files/8cb5668d3e53a1870d35059cac6415cc8b659297.pdf",
  },
];
