/**
 * Удирдамжийн PDF → `public/guideline-text/<id>.json` (хуудас бүрийн текст).
 *
 *   bun scripts/guidelines/import.ts <id> <pdf> [ocr-хавтас]
 *
 * Текст давхаргатай хуудсыг `pdftotext` (poppler) уншина. Скан хуудсын
 * текстийг `ocr-хавтас/p-NN.txt`-ээс авч `ocr: true` гэж тэмдэглэнэ.
 * Хоосон (<20 тэмдэгт) хуудас алгасна. Дэлгэрэнгүй: docs/recipes/add-guideline.md
 */
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import type { GuidelinePage } from "@/lib/domain/guideline";

const [id, pdf, ocrDir] = process.argv.slice(2);
if (!id || !pdf) throw new Error("usage: import.ts <id> <pdf> [ocr-dir]");

const pageCount = (): number =>
  Number(/Pages:\s+(\d+)/.exec(execFileSync("pdfinfo", [pdf], { encoding: "utf8" }))?.[1] ?? 0);

/** Private-use глиф (Wingdings bullet) → «-», илүү хоосон мөр шахна. */
const clean = (text: string): string =>
  text
    .replace(/[\uE000-\uF8FF]/g, "-")
    .replace(/\f/g, "")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();

const ocrFile = (page: number): string =>
  path.join(ocrDir ?? "", `p-${String(page).padStart(2, "0")}.txt`);

const textLayer = (page: number): string =>
  execFileSync("pdftotext", ["-f", String(page), "-l", String(page), pdf, "-"], { encoding: "utf8" });

const readPage = (page: number): GuidelinePage => {
  const ocr = Boolean(ocrDir) && existsSync(ocrFile(page));
  const raw = ocr ? readFileSync(ocrFile(page), "utf8") : textLayer(page);
  return { page, ocr, text: clean(raw) };
};

const pages = Array.from({ length: pageCount() }, (_, i) => readPage(i + 1)).filter(
  (p) => p.text.length >= 20,
);

writeFileSync(`public/guideline-text/${id}.json`, JSON.stringify({ id, pages }));
console.log(`${id}: ${pages.length} хуудас (${pages.filter((p) => p.ocr).length} OCR)`);
