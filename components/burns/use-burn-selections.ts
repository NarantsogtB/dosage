"use client";

import { useMemo } from "react";
import type { BodyRegionId, BurnDepth, BurnSelection, BurnSurface } from "@/lib/domain/body-region";
import { SURFACE_SHARE } from "@/lib/data/burns/surfaces";
import { changeActivePatient, snapshotState, usePatients } from "@/components/calculator/patient-store";
import { NO_BURNS, type BurnState } from "@/components/calculator/patient-extras";
import { activeOf, type PatientsState } from "@/components/calculator/patients";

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

const DEPTHS: readonly string[] = ["superficial", "partial", "full"] satisfies readonly BurnDepth[];

/** Хадгалсан түлхүүр одоо ч хүчинтэй эсэх — эвдэрсэн утга БГТ%-д орохгүй. */
const isSelection = (entry: [string, string]): entry is [SelectionKey, BurnDepth] => {
  const [region, surface] = entry[0].split(":");
  const share = SURFACE_SHARE[region as BodyRegionId]?.[surface as BurnSurface];
  return DEPTHS.includes(entry[1]) && share > 0;
};

export const selectionMapOf = (regions: BurnState["regions"]): SelectionMap =>
  new Map(Object.entries(regions).filter(isSelection));

const burnsOf = (state: PatientsState): BurnState => activeOf(state)?.burns ?? NO_BURNS;

const change = (patch: Partial<BurnState>): void =>
  changeActivePatient({ burns: { ...burnsOf(snapshotState()), ...patch } });

const setDepth: ToggleRegion = (region, surface, depth) => {
  const map = selectionMapOf(burnsOf(snapshotState()).regions);
  change({ regions: Object.fromEntries(withKey(map, keyOf(region, surface), depth)) });
};

const clear = (): void => change({ regions: {} });
const setHeight = (height: string): void => change({ height });
const setElapsed = (elapsed: string): void => change({ elapsed });

/**
 * Түлэгдэлтийн оролт — ИДЭВХТЭЙ өвчтөнийх (store). Өмнө нь хуудасны төлөвт байсан тул
 * өвчтөн солиход өмнөх хүүхдийн түлэгдсэн бүс шинэ хүүхдэд үлддэг байв.
 */
export const useBurnSelections = () => {
  const { regions, height, elapsed } = burnsOf(usePatients());
  const map = useMemo(() => selectionMapOf(regions), [regions]);
  const selections = useMemo(() => [...map.entries()].map(toSelection), [map]);
  return { map, selections, height, elapsed, setDepth, clear, setHeight, setElapsed };
};
