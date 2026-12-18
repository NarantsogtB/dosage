"use client";

import { useDeferredValue, useMemo, useState } from "react";
import { GUIDELINES } from "@/lib/data/guidelines/catalog";
import { searchGuidelines, type GuidelineHit } from "@/lib/guidelines/search";
import { useTrackOpened } from "@/components/analytics/use-track-opened";
import StandaloneScreen from "@/components/v4/StandaloneScreen";
import type { HeroData } from "@/components/v4/ToolHero";
import GuidelineResults, { type ResultsView } from "./GuidelineResults";
import GuidelineSearchField from "./GuidelineSearchField";
import { useGuidelineCorpus, type CorpusState } from "./use-guideline-corpus";

const NO_HITS: readonly GuidelineHit[] = [];

const hitsOf = (state: CorpusState, query: string): readonly GuidelineHit[] =>
  state.status === "ready" && query.trim() ? searchGuidelines(state.corpus, GUIDELINES, query) : NO_HITS;

const readyView = (query: string, hits: readonly GuidelineHit[]): ResultsView => {
  if (!query.trim()) return "empty";
  return hits.length ? "hits" : "none";
};

const viewOf = (state: CorpusState, query: string, hits: readonly GuidelineHit[]): ResultsView =>
  state.status === "ready" ? readyView(query, hits) : state.status;

const heroOf = (view: ResultsView, hits: readonly GuidelineHit[]): HeroData =>
  view === "hits"
    ? { value: hits.length, unit: "хэсэг", label: "Таарсан хэсэг, хамгийн ойроос нь" }
    : { value: GUIDELINES.length, unit: "заавар", label: "ЭМЯ-ны эмнэлзүйн зааврын текстээс хайна" };

/** ЭМЯ-ны эмнэлзүйн зааврын хайлт: хөтөч дотор BM25, хуудас бүрээр ишлэл. */
export default function GuidelinesPage() {
  useTrackOpened("guidelines");
  const corpus = useGuidelineCorpus();
  const [query, setQuery] = useState("");
  const deferred = useDeferredValue(query);
  const hits = useMemo(() => hitsOf(corpus, deferred), [corpus, deferred]);
  const view = viewOf(corpus, deferred, hits);
  return (
    <StandaloneScreen
      title="Эмнэлзүйн заавар"
      caption="Эрүүл мэндийн сайдын тушаалаар баталсан"
      hero={heroOf(view, hits)}
      form={<GuidelineSearchField value={query} onChange={setQuery} />}
      results={<GuidelineResults view={view} query={deferred} hits={hits} />}
    />
  );
}
