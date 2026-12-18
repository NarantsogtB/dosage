import { foldCase } from "./tokenize";
import { stem } from "./stem";

export interface SnippetPart {
  readonly text: string;
  readonly hit: boolean;
}

/** Картанд харагдах хэсгийн урт (тэмдэгт). */
const WINDOW = 320;
const WORD = /[\p{L}\p{N}]+/gu;

const isHit = (word: string, terms: readonly string[]): boolean => {
  const s = stem(foldCase(word));
  return terms.some((t) => s.startsWith(t));
};

/** Анхны таарсан үгийн өмнөх 80 тэмдэгтээс эхэлнэ. */
const windowStart = (text: string, terms: readonly string[]): number => {
  const first = [...text.matchAll(WORD)].find((m) => isHit(m[0], terms));
  return Math.max(0, (first?.index ?? 0) - 80);
};

const cut = (text: string, start: number): string => {
  const body = text.slice(start, start + WINDOW).replace(/\s+/g, " ").trim();
  const head = start > 0 ? "… " : "";
  return head + body + (start + WINDOW < text.length ? " …" : "");
};

const split = (text: string, terms: readonly string[]): readonly SnippetPart[] =>
  text.split(/([\p{L}\p{N}]+)/u).filter(Boolean).map((part) => ({ text: part, hit: isHit(part, terms) }));

/** Хайлтын түлхүүрүүдийг тодруулсан богино ишлэл. */
export const snippet = (text: string, terms: readonly string[]): readonly SnippetPart[] =>
  split(cut(text, windowStart(text, terms)), terms);
