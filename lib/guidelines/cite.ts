import type { Guideline } from "../domain/guideline";

const dotDate = (iso: string): string => iso.replaceAll("-", ".");

/** «ЭМС-ын А/692 тушаал · 4-р хавсралт · 2021.11.15» */
export const orderLine = (g: Guideline): string =>
  [`ЭМС-ын ${g.order} тушаал`, g.annex, dotDate(g.date)].filter(Boolean).join(" · ");

/** Ишлэл: тушаал · хавсралт · огноо · х. N (бидэнд буй PDF-ийн хуудас). */
export const citation = (g: Guideline, page: number): string => `${orderLine(g)} · х. ${page}`;
