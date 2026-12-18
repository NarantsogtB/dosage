import { describe, expect, it } from "vitest";
import { drugKeysOf, drugsInText } from "@/lib/guidelines/drug-links";
import { makeDrug } from "@/tests/fixtures/make-drug";

const amox = makeDrug([], { id: "amox", inn: "Amoxicillin", innMn: "Амоксициллин" });
const coamox = makeDrug([], { id: "coamox", inn: "Amoxicillin-clavulanate", innMn: "Амоксициллин + Клавуланат" });
const retired = makeDrug([], { id: "old", inn: "Salbutamol", innMn: "Салбутамол", status: "retired" });
const iron = makeDrug([], { id: "iron", inn: "Ferrous sulfate (элементар төмөр)", innMn: "Төмрийн сульфат" });
const keys = drugKeysOf([amox, coamox, retired, iron]);
const idsIn = (text: string) => drugsInText(text, keys).map(({ id }) => id);

describe("drugsInText", () => {
  it("дагавартай кирилл нэрийг олно", () => {
    expect(idsIn("Амоксициллинаар 7 хоног эмчилнэ")).toEqual(["amox"]);
  });

  it("латин нэрийг олно", () => {
    expect(idsIn("Clarithromycin based triple: Amoxicillin 1 g")).toEqual(["amox"]);
  });

  it("хавсарсан эм нэрийн бүх үг гарвал л таарна", () => {
    expect(idsIn("амоксициллин-клавуланат 625 мг")).toEqual(["amox", "coamox"]);
  });

  it("идэвхгүй эм, ерөнхий үгээр холбохгүй", () => {
    expect(idsIn("салбутамол, төмрийн сульфат")).toEqual([]);
  });
});
