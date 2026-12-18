"use client";

import { useMemo } from "react";
import { isReady, toPatient } from "@/components/calculator/patient-form";
import { usePatientForm } from "@/components/calculator/patient-store";
import { useChoices } from "@/components/calculator/use-choices";
import { useDosageResults } from "@/components/calculator/use-dosage-results";
import { useSelectedDrugs } from "@/components/calculator/use-selected-drugs";

/**
 * Desktop зүүн баганын «Энэ өвчтөнд» — хэрэгслийн хуудсанд. Өвчтөнд хадгалсан заалт,
 * бэлдмэлээр, `/dose`-ийнхтой ЯГ ижил тун.
 * Түүх бичихгүй, analytics илгээхгүй — зөвхөн харуулна.
 */
export const usePatientDrugResults = () => {
  const [form] = usePatientForm();
  const { drugs } = useSelectedDrugs();
  const { indications, formulations } = useChoices();
  const patient = useMemo(() => toPatient(form), [form]);
  const results = useDosageResults({ drugs, patient, indications, ready: isReady(form) });
  return { drugs, results, formulations };
};
