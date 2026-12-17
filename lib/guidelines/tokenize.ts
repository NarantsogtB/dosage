import { stem } from "./stem";

/** Хайлтад утгагүй түгээмэл үгс. */
const STOP_WORDS = new Set([
  "ба", "болон", "нь", "бол", "эсвэл", "зэрэг", "юм", "байна", "байх", "буюу",
  "мөн", "энэ", "тэр", "үед", "дээр", "доор", "гэх", "гэж", "хийх", "бөгөөд",
  "and", "or", "the", "of", "in", "with",
]);

/** Үсэг, тоо биш бүхнийг зай болгоно. «H.pylori» → «h pylori». */
const SEPARATORS = /[^\p{L}\p{N}]+/gu;

/** Жижиг үсэг, ё → е. */
export const foldCase = (text: string): string => text.toLowerCase().replace(/ё/g, "е");

const keep = (word: string): boolean => word.length > 1 && !STOP_WORDS.has(word);

/** Текст → хайлтын түлхүүрүүд (stem хийсэн), дарааллаараа. */
export const tokenize = (text: string): readonly string[] =>
  foldCase(text).split(SEPARATORS).filter(keep).map(stem);
