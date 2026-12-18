import { describe, expect, it } from "vitest";
import { adrenaline } from "@/lib/data/drugs/adrenaline";
import { ceftriaxone } from "@/lib/data/drugs/ceftriaxone";
import { ciprofloxacin } from "@/lib/data/drugs/ciprofloxacin";
import { metoclopramide } from "@/lib/data/drugs/metoclopramide";
import { calculateDosage } from "@/lib/engine/calculate-dosage";
import { formulationAmounts } from "@/lib/engine/formulation/formulation-amount";
import { emergencyDrugRows } from "@/lib/emergency/emergency-rows";
import { roundVolume } from "@/lib/engine/math/round-volume";

const NEONATE = { weightKg: 3.2, ageMonths: 0 };
const dayOf = (weightKg: number, indicationCode?: string) => {
  const result = calculateDosage(metoclopramide, { weightKg, ageMonths: 60 }, { indicationCode });
  return result.type === "dosage" ? result.data.perDay.maxMg : null;
};
const maxOf = ({ max }: { readonly max: number }) => max;
const IM_70_MCG = { range: { minMg: 70, maxMg: 70 }, doseUnit: "mcg", route: "im" } as const;
const ampoule = adrenaline.formulations.find((item) => item.id === "1mg-ml-1")!;

describe("Тунгийн аюулгүй байдал (2026-12-18)", () => {
  it.each([ceftriaxone, ciprofloxacin])("нярайд өөр заалтын тун орлуулахгүй: $id", (drug) => {
    expect(calculateDosage(drug, NEONATE).type).not.toBe("dosage");
  });

  it.each([
    [0.07, 0.07],
    [0.075, 0.08],
    [0.125, 0.13],
    [1.24, 1.2],
  ])("1 мл-ээс бага эзэлхүүн 0.01 мл-ээр: %d → %d", (ml, rounded) => {
    expect(roundVolume(ml)).toBe(rounded);
  });

  it("адреналин: 7 кг анафилакси 70 мкг = 0.07 мл (1 мг/мл)", () => {
    expect(formulationAmounts(ampoule, IM_70_MCG)[0]?.max).toBe(0.07);
  });

  it("адреналин IV/IO: шингэлсэн, шингэлээгүй хоёр хувилбар, тун ижил", () => {
    const [arrest, anaphylaxis] = emergencyDrugRows([adrenaline], { weightKg: 40, ageMonths: 132 });
    expect(arrest.amounts.map(maxOf)).toEqual([4, 0.4]);
    expect(arrest.amount?.formulation.id).toBe("0.1mg-ml-0");
    expect(anaphylaxis.amounts.map(maxOf)).toEqual([0.3]);
  });

  it.each([undefined, "ponv"])("метоклопрамид хоногт 0.5 мг/кг-аас давахгүй (%s)", (code) => {
    expect(dayOf(20, code)).toBeLessThanOrEqual(10);
  });
});
