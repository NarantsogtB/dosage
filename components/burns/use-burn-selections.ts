"use client";

import { useCallback, useState } from "react";
import type { BodyRegionId, BurnDepth, BurnSelection, BurnSurface } from "@/lib/domain/body-region";
import { SURFACE_SHARE } from "@/lib/data/burns/surfaces";

/** Сонголтын түлхүүр: бүс + тал. Толгойн урд, ар тал нь тусдаа сонголт (Lund-Browder). */
export type SelectionKey = `${BodyRegionId}:${BurnSurface}`;

export type SelectionMap = ReadonlyMap<SelectionKey, BurnDepth>;

export type ToggleRegion = (region: BodyRegionId, surface: BurnSurface, depth?: BurnDepth) => void;

export const keyOf = (region: BodyRegionId, surface: BurnSurface): SelectionKey => `${region}:${surface}`;

export const parseKey = (key: SelectionKey): readonly [BodyRegionId, BurnSurface] => {
  const [region, surface] = key.split(":");
  return [region as BodyRegionId, surface as BurnSurface];
};

const withKey = (map: SelectionMap, key: SelectionKey, depth?: BurnDepth): SelectionMap => {
  const next = new Map(map);
  if (depth === undefined) next.delete(key);
  else next.set(key, depth);
  return next;
};

/** Тал бүрийн сонголт → бүсийн бутархай (`SURFACE_SHARE`): хоёр талтай бүсийн нэг тал = 0.5. */
export const toSelection = ([key, depth]: readonly [SelectionKey, BurnDepth]): BurnSelection => {
  const [region, surface] = parseKey(key);
  return { region, depth, fraction: SURFACE_SHARE[region][surface] };
};

/** Сонгосон бүс × тал бүрийн түлэгдэлтийн зэргийг хадгална. */
export const useBurnSelections = () => {
  const [map, setMap] = useState<SelectionMap>(new Map());

  const setDepth: ToggleRegion = useCallback(
    (region, surface, depth) => setMap((current) => withKey(current, keyOf(region, surface), depth)),
    [],
  );

  const clear = useCallback(() => setMap(new Map()), []);

  const selections: readonly BurnSelection[] = [...map.entries()].map(toSelection);

  return { map, selections, setDepth, clear };
};
