"use client";

import { useCallback, useMemo } from "react";
import { changeActivePatient, snapshotState, usePatients } from "./patient-store";
import { NO_CHOICES, withChoice, type DrugChoice, type DrugChoices } from "./patient-extras";
import { activeOf, type PatientsState } from "./patients";

export type IndicationMap = ReadonlyMap<string, string | undefined>;
export type FormulationMap = ReadonlyMap<string, string | undefined>;

/** Эм тус бүрд эмчийн сонгосон заалт, бэлдмэл — үр дүнгийн картуудад. */
export interface Choices {
  readonly indications: IndicationMap;
  readonly formulations: FormulationMap;
  readonly onIndication: (drugId: string, code?: string) => void;
  readonly onFormulation: (drugId: string, formulationId: string) => void;
}

const choicesOf = (state: PatientsState): DrugChoices => activeOf(state)?.choices ?? NO_CHOICES;

const mapOf = (choices: DrugChoices, key: keyof DrugChoice): ReadonlyMap<string, string | undefined> =>
  new Map(Object.entries(choices).map(([id, choice]) => [id, choice[key]]));

/** Идэвхтэй өвчтөний нэг эмийн сонголтыг хадгална. */
export const chooseForActive = (drugId: string, change: DrugChoice): void =>
  changeActivePatient({ choices: withChoice(choicesOf(snapshotState()), drugId, change) });

/**
 * Заалт ба бэлдмэлийн сонголт — ИДЭВХТЭЙ өвчтөнийх (store). Өвчтөн солиход солигдоно,
 * өөр хэрэгсэл рүү ороод буцахад хэвээр. Хуваалцах линк (Шат 5) эндээс уншина.
 */
export const useChoices = (): Choices => {
  const choices = choicesOf(usePatients());
  const onIndication = useCallback((drugId: string, indication?: string) => chooseForActive(drugId, { indication }), []);
  const onFormulation = useCallback((drugId: string, formulation: string) => chooseForActive(drugId, { formulation }), []);
  return useMemo(
    () => ({
      indications: mapOf(choices, "indication"),
      formulations: mapOf(choices, "formulation"),
      onIndication,
      onFormulation,
    }),
    [choices, onIndication, onFormulation],
  );
};
