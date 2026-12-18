import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { buildIndex, expandTerm, rank } from "@/lib/guidelines/bm25";
import { buildCorpus, searchGuidelines } from "@/lib/guidelines/search";
import { GUIDELINES } from "@/lib/data/guidelines/catalog";
import type { Guideline, GuidelineText } from "@/lib/domain/guideline";

const docsOf = (results: readonly { doc: number }[]) => results.map((r) => r.doc);

describe("bm25", () => {
  const index = buildIndex(["амлодипин тун", "лизиноприл тун тун", "хатгаа"]);

  it("олон удаа орсон, ховор үгтэй баримтыг дээр гаргана", () => {
    expect(docsOf(rank(index, "амлодипин", 5))).toEqual([0]);
    expect(docsOf(rank(index, "тун", 5))).toEqual([1, 0]);
  });

  it("угтвараар таарна, бүтэн таарсан нь илүү жинтэй", () => {
    expect(expandTerm(index, "амло")).toEqual(new Map([["амлодипин", 0.8]]));
    expect(expandTerm(index, "ам").size).toBe(0);
  });

  it("таарахгүй асуултад хоосон", () => {
    expect(rank(index, "инсулин", 5)).toEqual([]);
  });
});

const guideline: Guideline = {
  id: "g",
  title: "Туршилтын заавар",
  order: "А/1",
  date: "2021-01-01",
  url: "https://moh.gov.mn/x.pdf",
};

const doc: GuidelineText = {
  id: "g",
  pages: [
    { page: 3, ocr: false, text: "Амлодипин 5 мг эхлэх тун." },
    { page: 7, ocr: true, text: "Уушгины хатгааны хүндийн зэрэг." },
  ],
};

describe("searchGuidelines", () => {
  const corpus = buildCorpus([doc]);

  it("хуудас, OCR тэмдэг, удирдамжтай нь буцаана", () => {
    const [hit] = searchGuidelines(corpus, [guideline], "хатгаа");
    expect(hit.guideline.order).toBe("А/1");
    expect(hit.passage.page).toBe(7);
    expect(hit.passage.ocr).toBe(true);
  });

  it("каталогт байхгүй удирдамжийн хэсгийг хасна", () => {
    expect(searchGuidelines(corpus, [], "хатгаа")).toEqual([]);
  });
});

const ids = GUIDELINES.map(({ id }) => id);

describe("удирдамжийн өгөгдөл", () => {
  it.each(ids)("%s: public/guideline-text-д текст бий", (id) => {
    const path = `public/guideline-text/${id}.json`;
    expect(existsSync(path)).toBe(true);
    const data = JSON.parse(readFileSync(path, "utf8")) as GuidelineText;
    expect(data.id).toBe(id);
    expect(data.pages.length).toBeGreaterThan(0);
  });

  it("каталогийн id давхардахгүй, холбоос moh.gov.mn-ийн PDF", () => {
    expect(new Set(ids).size).toBe(GUIDELINES.length);
    for (const g of GUIDELINES) expect(g.url).toMatch(/^https:\/\/moh\.gov\.mn\/uploads\/files\/\w+\.pdf$/);
  });
});
