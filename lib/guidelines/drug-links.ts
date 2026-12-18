import type { Drug } from "../domain/drug";
import { foldCase } from "./tokenize";

/** Эмийн нэрийн дотор байгаа ч ганцаараа эмийг заахгүй үгс. */
const GENERIC = new Set(["глюкоз", "glucose", "сульфат", "sulfate", "натрийн", "sodium", "төмрийн", "цайрын"]);
const WORD = /[\p{L}]+/gu;
const MIN_KEY = 5;

const wordsOf = (text: string): readonly string[] => foldCase(text).match(WORD) ?? [];

/** Нэрийн гол үгс: хаалт доторхыг хасна, богино ба ерөнхий үгийг алгасна. */
const keysOf = (name: string): readonly string[] =>
  wordsOf(name.replace(/\(.*?\)/g, "")).filter((w) => w.length >= MIN_KEY && !GENERIC.has(w));

interface DrugKeys {
  readonly drug: Drug;
  /** Кирилл ба латин нэр — аль нэгнийх нь бүх үг текстэд байвал таарна. */
  readonly names: readonly (readonly string[])[];
}

const toKeys = (drug: Drug): DrugKeys => ({
  drug,
  names: [keysOf(drug.innMn), keysOf(drug.inn)].filter((keys) => keys.length > 0),
});

/** Тунгийн тооцоолууртай (идэвхтэй) эмүүдийн нэрийн түлхүүр — нэг удаа. */
export const drugKeysOf = (drugs: readonly Drug[]): readonly DrugKeys[] =>
  drugs.filter((d) => d.status === "active").map(toKeys).filter((k) => k.names.length > 0);

const hasWord = (words: readonly string[], key: string): boolean => words.some((w) => w.startsWith(key));

const mentions = (words: readonly string[], keys: DrugKeys): boolean =>
  keys.names.some((name) => name.every((key) => hasWord(words, key)));

/**
 * Текстэд нэр нь гарсан эмүүд (дагавартай ч таарна: «амоксициллинаар»).
 * Тун тооцохгүй — зөвхөн тооцоолуурын хуудас руу холбох эмийг олно.
 */
export const drugsInText = (text: string, keys: readonly DrugKeys[]): readonly Drug[] => {
  const words = wordsOf(text);
  return keys.filter((k) => mentions(words, k)).map((k) => k.drug);
};
