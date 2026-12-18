import { describe, expect, it } from "vitest";
import { EMPTY_FORM } from "@/components/calculator/patient-form";
import { burnsFrom, choicesFrom, withChoice } from "@/components/calculator/patient-extras";
import {
  NO_PATIENTS,
  activeOf,
  addPatient,
  changeActive,
  labelOf,
  newPatient,
  removePatient,
  setActive,
  weightTextOf,
  type PatientsState,
} from "@/components/calculator/patients";
import { reopenedState } from "@/components/history/reopen-entry";
import { sharedState } from "@/components/calculator/use-share";
import { selectionMapOf } from "@/components/burns/use-burn-selections";
import type { HistoryEntry } from "@/lib/history/history";

const form = (weight: string, years = "3") => ({ ...EMPTY_FORM, weight, years });

const stateOf = (...weights: string[]): PatientsState =>
  weights.reduce<PatientsState>((state, weight, i) => addPatient(state, newPatient(`p${i + 1}`, form(weight))) ?? state, NO_PATIENTS);

const ENTRY: HistoryEntry = { id: "h", at: 0, label: "", weightKg: 8, ageMonths: 8, drugId: "paracetamol", formulation: "250mg-5ml-1" };

const weightsOf = (state: PatientsState | null): readonly string[] =>
  (state ?? NO_PATIENTS).patients.map((patient) => patient.form.weight);
const activeIn = (state: PatientsState | null) => activeOf(state ?? NO_PATIENTS);

describe("түүхээс дахин нээх", () => {
  it("6 дүүрсэн үед юу ч өөрчлөхгүй (идэвхтэй өвчтөнийг дарахгүй)", () => {
    expect(reopenedState(stateOf("11", "12", "13", "14", "15", "16"), ENTRY, "new")).toBeNull();
  });

  it("зайтай бол шинээр нэмж, эм, бэлдмэлийг сэргээнэ", () => {
    const state = reopenedState(stateOf("11"), ENTRY, "new");
    expect(weightsOf(state)).toEqual(["11", "8"]);
    expect(activeIn(state)).toMatchObject({ drugIds: ["paracetamol"], choices: { paracetamol: { formulation: "250mg-5ml-1" } } });
  });

  it("ижил өвчтөн байвал хуулбар үүсгэхгүй", () => {
    const once = reopenedState(stateOf("11"), ENTRY, "a") ?? NO_PATIENTS;
    const twice = reopenedState(once, ENTRY, "b");
    expect(weightsOf(twice)).toEqual(["11", "8"]);
  });

  it("дүүрсэн ч ижил өвчтөн байвал түүнийг нээнэ", () => {
    const full = stateOf("11", "12", "13", "14", "15", "16");
    const entry = { ...ENTRY, weightKg: 13, ageMonths: 36 };
    expect(reopenedState(full, entry, "new")?.activeId).toBe("p3");
  });
});

describe("хуваалцсан линк", () => {
  const calc = { weightKg: 9, ageMonths: 10, drugs: [{ id: "amoxicillin", indication: "pneumonia" }] };

  it("идэвхтэй өвчтөнийг дарахгүй, тусад нь нэмнэ", () => {
    const state = sharedState(stateOf("11"), calc, "new");
    expect(weightsOf(state)).toEqual(["11", "9"]);
    expect(activeIn(state)).toMatchObject({ drugIds: ["amoxicillin"], choices: { amoxicillin: { indication: "pneumonia" } } });
  });

  it("6 дүүрсэн бол нээхгүй", () => {
    expect(sharedState(stateOf("11", "12", "13", "14", "15", "16"), calc, "new")).toBeNull();
  });
});

describe("өвчтөн бүрийн төлөв тусдаа", () => {
  it("заалт, түлэгдсэн бүс нөгөө өвчтөнд гарахгүй", () => {
    const first = setActive(stateOf("12", "20"), "p1");
    const choices = withChoice({}, "amoxicillin", { indication: "pneumonia" });
    const burns = { regions: { "head:front": "partial" }, height: "110", elapsed: "2" };
    const changed = changeActive(first, { choices, burns }, "x");
    expect(activeOf(changed)).toMatchObject({ choices, burns });
    expect(activeOf(setActive(changed, "p2"))).toMatchObject({ choices: {}, burns: { regions: {}, height: "", elapsed: "" } });
  });

  it("нэг эмийн бэлдмэл солиход заалт хэвээр", () => {
    const choices = withChoice(withChoice({}, "a", { indication: "x" }), "a", { formulation: "y" });
    expect(choices).toEqual({ a: { indication: "x", formulation: "y" } });
  });
});

describe("өвчтөний нэр, жин", () => {
  it("устгахад бусдын дугаар өөрчлөгдөхгүй, дугаар дахин олгогдохгүй", () => {
    const state = removePatient(stateOf("10", "20", "30"), "p1");
    expect(state.patients.map(labelOf)).toEqual(["Өвчтөн 2", "Өвчтөн 3"]);
    const next = addPatient(removePatient(state, "p3"), newPatient("p4"));
    expect(next?.patients.map(labelOf)).toEqual(["Өвчтөн 2", "Өвчтөн 4"]);
  });

  it("граммаар оруулсан жинг кг-аар харуулна", () => {
    expect(weightTextOf(newPatient("a", { ...form("3200", "0"), weightUnit: "g" }))).toBe("3.2 кг");
    expect(weightTextOf(newPatient("a"))).toBe("жин оруулаагүй");
  });
});

describe("хадгалсан утгыг сэргээх", () => {
  it("эвдэрсэн заалт, түлэгдэлтийг хаяна", () => {
    expect(choicesFrom("x")).toEqual({});
    expect(choicesFrom({ a: { indication: 5, formulation: "f" } })).toEqual({ a: { indication: undefined, formulation: "f" } });
    expect(burnsFrom(null)).toEqual({ regions: {}, height: "", elapsed: "" });
  });

  it("үл мэдэгдэх бүс, зэрэг, нөгөө тал БГТ%-д орохгүй", () => {
    const map = selectionMapOf({ "head:front": "partial", "tail:front": "full", "head:back": "zzz", "buttock_left:front": "full" });
    expect([...map.keys()]).toEqual(["head:front"]);
  });
});
