import { describe, expect, it } from "vitest";
import { calculateDosage } from "@/lib/engine";
import { prescriptionLines, prescriptionOf, prescriptionText } from "@/lib/format/format-prescription";
import { makeDrug, makeRule } from "../fixtures/make-drug";

const RULE = makeRule({
  indication: { code: "pneumonia", labelMn: "Уушгины хатгаа" },
  basis: { kind: "per_kg_per_dose", minMgPerKg: 40, maxMgPerKg: 40 },
  duration: { minDays: 3, maxDays: 5 },
});
const drug = makeDrug([RULE], {
  id: "x",
  inn: "Testicillin",
  formulations: [
    { kind: "liquid", id: "weak", labelMn: "125mg/5ml", mgPerMl: 25 },
    { kind: "liquid", id: "strong", labelMn: "250mg/5ml", mgPerMl: 50 },
  ],
});
const PATIENT = { weightKg: 12, ageMonths: 24 };
const result = calculateDosage(drug, PATIENT);
const textOf = (formulation?: string) => prescriptionOf(drug, result, formulation);

describe("жорын текст", () => {
  it("зам, давтамж, хоног, мл + концентраци, заалтыг бичнэ", () => {
    expect(textOf("strong")).toBe(
      "Testicillin — 480 мг, амаар, өдөрт 2 удаа (12 цаг тутам), 3–5 хоног\n= 9.6 мл · 250 мг / 5 мл\nЗаалт: Уушгины хатгаа",
    );
  });

  it("сонгосон бэлдмэл солиход мл, концентраци ХАМТ солигдоно", () => {
    expect(textOf("weak")).toContain("= 19.2 мл · 125 мг / 5 мл");
  });

  it("хэмжиж болохгүй хэлбэрийг бичихгүй", () => {
    const tablet = { ...drug, formulations: [{ kind: "solid" as const, id: "t", labelMn: "5000mg", mgPerUnit: 5000, unitMn: "таблет", divisible: true }] };
    const outcome = calculateDosage(tablet, PATIENT);
    expect(outcome.type === "dosage" && prescriptionLines(tablet, outcome.data)).toHaveLength(2);
  });

  it("олон эмийг хоосон мөрөөр тусгаарлана, тун гараагүйг алгасна", () => {
    const results = new Map([["x", result]]);
    const other = makeDrug([], { id: "y" });
    const text = prescriptionText({ drugs: [drug, other], results, patient: PATIENT, formulations: new Map([["x", "strong"]]) });
    expect(text.split("\n\n")).toHaveLength(2);
    expect(text.startsWith("12 кг · 2 нас\n\nTesticillin")).toBe(true);
  });
});
