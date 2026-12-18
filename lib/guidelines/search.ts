import type { Guideline, GuidelinePassage, GuidelineText } from "../domain/guideline";
import { buildIndex, rank, type Bm25Index } from "./bm25";
import { chunkGuideline } from "./chunk";
import { snippet, type SnippetPart } from "./snippet";
import { tokenize } from "./tokenize";

export interface GuidelineCorpus {
  readonly passages: readonly GuidelinePassage[];
  readonly index: Bm25Index;
}

export interface GuidelineHit {
  readonly guideline: Guideline;
  readonly passage: GuidelinePassage;
  readonly snippet: readonly SnippetPart[];
}

/** Удирдамжуудын текстээс хайлтын корпус (нэг удаа, хөтөч дотор). */
export const buildCorpus = (docs: readonly GuidelineText[]): GuidelineCorpus => {
  const passages = docs.flatMap(chunkGuideline);
  return { passages, index: buildIndex(passages.map((p) => p.text)) };
};

const byId = (catalog: readonly Guideline[]) => new Map(catalog.map((g) => [g.id, g]));

/**
 * Асуултад хамгийн тохирох хэсгүүд. Хариулт зохиохгүй — зөвхөн удирдамжийн
 * эх текст, хуудасны дугаартай. Каталогт байхгүй удирдамжийн хэсгийг хасна.
 */
export const searchGuidelines = (
  corpus: GuidelineCorpus,
  catalog: readonly Guideline[],
  query: string,
  limit = 20,
): readonly GuidelineHit[] => {
  const guidelines = byId(catalog);
  const terms = tokenize(query);
  return rank(corpus.index, query, limit).flatMap(({ doc }) => {
    const passage = corpus.passages[doc];
    const guideline = guidelines.get(passage.guidelineId);
    return guideline ? [{ guideline, passage, snippet: snippet(passage.text, terms) }] : [];
  });
};
