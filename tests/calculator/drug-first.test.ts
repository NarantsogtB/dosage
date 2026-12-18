import { describe, expect, it } from "vitest";
import { EMPTY_FORM } from "@/components/calculator/patient-form";
import { NO_PATIENTS, activeOf, changeActive, isDraft, updatePatient } from "@/components/calculator/patients";
import { sheetTitle } from "@/components/home/patient-draft";
import { targetForNew } from "@/components/home/patient-sheet-store";

const drugFirst = changeActive(NO_PATIENTS, { drugIds: ["amoxicillin"] }, "draft");

describe("эм → жин дараалал", () => {
  it("эм эхэлж сонгоход «Шинэ өвчтөн» тэр ноорогийг бөглөнө", () => {
    const draft = activeOf(drugFirst);
    expect(targetForNew(drugFirst)).toEqual({ editing: draft });
    expect(sheetTitle(draft)).toBe("Шинэ өвчтөн");
  });

  it("жин оруулахад сонгосон эм хэвээр, нэг л өвчтөн", () => {
    const filled = updatePatient(drugFirst, "draft", { form: { ...EMPTY_FORM, weight: "12.5", years: "2" } });
    expect(filled.patients).toHaveLength(1);
    expect(activeOf(filled)?.drugIds).toEqual(["amoxicillin"]);
    expect(filled.patients.some(isDraft)).toBe(false);
  });

  it("ноорог байхгүй бол шинээр", () => {
    expect(targetForNew(NO_PATIENTS)).toEqual({});
  });
});
