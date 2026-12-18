import { tokenize } from "./tokenize";

/** Okapi BM25-ийн стандарт параметрүүд (Robertson & Zaragoza 2009). */
const K1 = 1.2;
const B = 0.75;
/** Угтвараар таарсан үг бүтэн таарсанаас бага жинтэй. */
const PREFIX_WEIGHT = 0.8;
/** Угтвараар хайх хамгийн богино түлхүүр. */
const MIN_PREFIX = 3;

type Posting = readonly [doc: number, tf: number];

export interface Bm25Index {
  readonly postings: ReadonlyMap<string, readonly Posting[]>;
  readonly lengths: readonly number[];
  readonly avgLength: number;
}

const countTerms = (tokens: readonly string[]): Map<string, number> => {
  const counts = new Map<string, number>();
  for (const t of tokens) counts.set(t, (counts.get(t) ?? 0) + 1);
  return counts;
};

const addPostings = (postings: Map<string, Posting[]>, doc: number, counts: Map<string, number>) => {
  for (const [term, tf] of counts) {
    const list = postings.get(term) ?? [];
    list.push([doc, tf]);
    postings.set(term, list);
  }
};

/** Баримт бүр нэг текст; индекс нь массивын дараалал. */
export const buildIndex = (texts: readonly string[]): Bm25Index => {
  const postings = new Map<string, Posting[]>();
  const lengths = texts.map((text, doc) => {
    const tokens = tokenize(text);
    addPostings(postings, doc, countTerms(tokens));
    return tokens.length;
  });
  const total = lengths.reduce((a, b) => a + b, 0);
  return { postings, lengths, avgLength: total / Math.max(lengths.length, 1) };
};

const prefixMatches = (index: Bm25Index, query: string): string[] =>
  query.length < MIN_PREFIX
    ? []
    : [...index.postings.keys()].filter((term) => term !== query && term.startsWith(query));

/** Асуултын нэг түлхүүрт таарах индексийн үгс, жинтэйгээ. */
export const expandTerm = (index: Bm25Index, query: string): ReadonlyMap<string, number> => {
  const out = new Map<string, number>(prefixMatches(index, query).map((t) => [t, PREFIX_WEIGHT]));
  if (index.postings.has(query)) out.set(query, 1);
  return out;
};

const idf = (index: Bm25Index, df: number): number => {
  const n = index.lengths.length;
  return Math.log(1 + (n - df + 0.5) / (df + 0.5));
};

const termScore = (index: Bm25Index, doc: number, tf: number): number => {
  const norm = 1 - B + (B * index.lengths[doc]) / index.avgLength;
  return (tf * (K1 + 1)) / (tf + K1 * norm);
};

const keepMax = (map: Map<number, number>, doc: number, value: number) => {
  map.set(doc, Math.max(map.get(doc) ?? 0, value));
};

const addTo = (map: Map<number, number>, doc: number, value: number) => {
  map.set(doc, (map.get(doc) ?? 0) + value);
};

const scoreTerm = (index: Bm25Index, term: string, weight: number, best: Map<number, number>) => {
  const list = index.postings.get(term) ?? [];
  const w = weight * idf(index, list.length);
  for (const [doc, tf] of list) keepMax(best, doc, w * termScore(index, doc, tf));
};

/** Нэг түлхүүрийн оноо баримт бүрд: өргөтгөлүүдийн хамгийн их нь. */
const scoreQueryTerm = (index: Bm25Index, query: string): Map<number, number> => {
  const best = new Map<number, number>();
  for (const [term, weight] of expandTerm(index, query)) scoreTerm(index, term, weight, best);
  return best;
};

const byScore = (a: ScoredDoc, b: ScoredDoc): number => b.score - a.score || a.doc - b.doc;

export interface ScoredDoc {
  readonly doc: number;
  readonly score: number;
}

/** Хамгийн өндөр оноотой `limit` баримт, оноо буурахаар. */
export const rank = (index: Bm25Index, query: string, limit: number): readonly ScoredDoc[] => {
  const totals = new Map<number, number>();
  for (const term of new Set(tokenize(query))) {
    for (const [doc, s] of scoreQueryTerm(index, term)) addTo(totals, doc, s);
  }
  return [...totals]
    .map(([doc, score]) => ({ doc, score }))
    .sort(byScore)
    .slice(0, limit);
};
