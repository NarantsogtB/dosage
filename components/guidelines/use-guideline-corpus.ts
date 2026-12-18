"use client";

import { useEffect, useState } from "react";
import { GUIDELINES } from "@/lib/data/guidelines/catalog";
import type { GuidelineText } from "@/lib/domain/guideline";
import { buildCorpus, type GuidelineCorpus } from "@/lib/guidelines/search";

export type CorpusState =
  | { readonly status: "loading" }
  | { readonly status: "ready"; readonly corpus: GuidelineCorpus }
  | { readonly status: "error" };

const fetchText = async (id: string): Promise<GuidelineText> => {
  const res = await fetch(`/guideline-text/${id}.json`);
  if (!res.ok) throw new Error(`guideline ${id}: ${res.status}`);
  return (await res.json()) as GuidelineText;
};

const load = async (): Promise<GuidelineCorpus> =>
  buildCorpus(await Promise.all(GUIDELINES.map((g) => fetchText(g.id))));

/** Хуудас солигдоход дахин татахгүй; алдаа гарвал дараагийн нээлтэд дахин оролдоно. */
let pending: Promise<GuidelineCorpus> | null = null;

const loadOnce = (): Promise<GuidelineCorpus> => {
  pending ??= load().catch((error: unknown) => {
    pending = null;
    throw error;
  });
  return pending;
};

/** Зааврын текстийг хөтөч дотор татаж, хайлтын индексийг нэг удаа үүсгэнэ. */
export const useGuidelineCorpus = (): CorpusState => {
  const [state, setState] = useState<CorpusState>({ status: "loading" });
  useEffect(() => {
    let live = true;
    const set = (next: CorpusState) => live && setState(next);
    loadOnce().then(
      (corpus) => set({ status: "ready", corpus }),
      () => set({ status: "error" }),
    );
    return () => {
      live = false;
    };
  }, []);
  return state;
};
