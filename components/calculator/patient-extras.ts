/**
 * Өвчтөн бүрд хамаарах нэмэлт төлөв: эмийн сонголт, түлэгдэлт. Цэвэр функцууд.
 *
 * Эдгээр нь өмнө нь хуудасны `useState`-д байсан тул өвчтөн солиход ӨМНӨХ
 * өвчтөний заалт, түлэгдсэн бүс шинэ өвчтөнд үлддэг байв (2026-12-18).
 */

/** Нэг эмд эмчийн сонгосон заалт, бэлдмэл. */
export interface DrugChoice {
  readonly indication?: string;
  readonly formulation?: string;
}

export type DrugChoices = Readonly<Record<string, DrugChoice>>;

/** `regions` — «бүс:тал» → зэрэг. Өндөр, ослын цаг нь оролтын түүхий текст. */
export interface BurnState {
  readonly regions: Readonly<Record<string, string>>;
  readonly height: string;
  readonly elapsed: string;
}

export const NO_CHOICES: DrugChoices = {};
export const NO_BURNS: BurnState = { regions: {}, height: "", elapsed: "" };

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const recordOf = (value: unknown): Record<string, unknown> => (isRecord(value) ? value : {});
const textOf = (value: unknown): string => (typeof value === "string" ? value : "");
const codeOf = (value: unknown): string | undefined => textOf(value) || undefined;

const toChoice = (value: unknown): DrugChoice => {
  const raw = recordOf(value);
  return { indication: codeOf(raw.indication), formulation: codeOf(raw.formulation) };
};

export const choicesFrom = (value: unknown): DrugChoices =>
  Object.fromEntries(Object.entries(recordOf(value)).map(([id, choice]) => [id, toChoice(choice)]));

const isTextEntry = (entry: [string, unknown]): entry is [string, string] =>
  typeof entry[1] === "string";

export const burnsFrom = (value: unknown): BurnState => {
  const raw = recordOf(value);
  return {
    regions: Object.fromEntries(Object.entries(recordOf(raw.regions)).filter(isTextEntry)),
    height: textOf(raw.height),
    elapsed: textOf(raw.elapsed),
  };
};

/** Нэг эмийн сонголтыг өөрчилнө, бусад эмийнх хэвээр. */
export const withChoice = (choices: DrugChoices, drugId: string, change: DrugChoice): DrugChoices => ({
  ...choices,
  [drugId]: { ...choices[drugId], ...change },
});
