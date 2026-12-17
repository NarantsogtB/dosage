import { describe, expect, it } from "vitest";
import { stem } from "@/lib/guidelines/stem";
import { foldCase, tokenize } from "@/lib/guidelines/tokenize";
import { chunkGuideline } from "@/lib/guidelines/chunk";
import { snippet, type SnippetPart } from "@/lib/guidelines/snippet";

describe("stem", () => {
  it("нөхцөлийн дагаврыг хасна", () => {
    expect(stem("эмчилгээний")).toBe("эмчилгээ");
    expect(stem("даралтаар")).toBe("даралт");
    expect(stem("хатгааны")).toBe("хатгаа");
  });

  it("богино үгийг огтлохгүй", () => {
    expect(stem("тун")).toBe("тун");
    expect(stem("ийн")).toBe("ийн");
  });
});

describe("tokenize", () => {
  it("жижиг үсэг, ё → е, тэмдэгтээр хуваана", () => {
    expect(foldCase("Ёс")).toBe("ес");
    expect(tokenize("H.pylori-ийг устгах")).toEqual(["pylori", "ийг", "устгах"]);
  });

  it("түгээмэл үг, нэг тэмдэгтийг хасна", () => {
    expect(tokenize("ба болон нь а тун")).toEqual(["тун"]);
  });
});

describe("chunkGuideline", () => {
  const page = (n: number, text: string) => ({ page: n, ocr: n > 1, text });

  it("хуудас бүрийн дугаар, OCR тэмдгийг хадгална", () => {
    const passages = chunkGuideline({ id: "g", pages: [page(1, "А"), page(2, "Б")] });
    expect(passages).toEqual([
      { guidelineId: "g", page: 1, ocr: false, text: "А" },
      { guidelineId: "g", page: 2, ocr: true, text: "Б" },
    ]);
  });

  it("богино догол мөрүүдийг нийлүүлж, урт мөрийг тусад нь үлдээнэ", () => {
    const long = "ж".repeat(800);
    const passages = chunkGuideline({ id: "g", pages: [page(1, `нэг\n\nхоёр\n\n${long}`)] });
    expect(passages.map(({ text }) => text)).toEqual(["нэг\n\nхоёр", long]);
  });
});

const hits = (parts: readonly SnippetPart[]) => parts.filter(({ hit }) => hit).map(({ text }) => text);
const joinParts = (parts: readonly SnippetPart[]) => parts.map(({ text }) => text).join("");

describe("snippet", () => {
  it("таарсан үгийг тодруулна", () => {
    const parts = snippet("Амлодипин 5 мг эхлэнэ", tokenize("амлодипин"));
    expect(hits(parts)).toEqual(["Амлодипин"]);
  });

  it("урт текстийг таарсан газраас тасалж … тавина", () => {
    const text = `${"ү ".repeat(200)}даралт ${"ө ".repeat(300)}`;
    const joined = joinParts(snippet(text, tokenize("даралт")));
    expect(joined.startsWith("… ")).toBe(true);
    expect(joined.endsWith(" …")).toBe(true);
    expect(joined).toContain("даралт");
  });
});
