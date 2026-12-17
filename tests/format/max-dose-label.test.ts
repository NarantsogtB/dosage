import { describe, expect, it } from "vitest";
import type { DoseCap } from "@/lib/domain/dose-cap";
import { calculateDosage } from "@/lib/engine";
import { maxDoseDetail, maxDoseTitle } from "@/lib/format/max-dose-label";
import { makeDrug, makeRule } from "../fixtures/make-drug";

/** 10 мг/кг, өдөрт 2 удаа (fixture). Зөвхөн хязгаарын хамрах хүрээг сольж шалгана. */
const outcomeWith = (cap: DoseCap, weightKg = 20) => {
  const drug = makeDrug([makeRule({ caps: [cap] })]);
  const out = calculateDosage(drug, { weightKg, ageMonths: 60 });
  if (out.type !== "dosage") throw new Error("тооцоолол амжилтгүй");
  return out.data;
};

describe("maxDoseTitle / maxDoseDetail", () => {
  it("нэг удаагийн хязгаарыг «хоногийн» гэж бичихгүй", () => {
    const outcome = outcomeWith({ kind: "absolute", scope: "per_dose", maxMg: 1000 });
    expect(outcome.limitScope).toBe("per_dose");
    expect(maxDoseTitle(outcome)).toBe("Нэг удаагийн дээд тунгийн");
    expect(maxDoseDetail(outcome)).toBe("200 / 1000 мг нэг удаад");
  });

  it("хоногийн хязгаарыг хоногоор харуулна", () => {
    const outcome = outcomeWith({ kind: "absolute", scope: "per_day", maxMg: 1000 });
    expect(outcome.limitScope).toBe("per_day");
    expect(maxDoseTitle(outcome)).toBe("Хоногийн дээд тунгийн");
    expect(maxDoseDetail(outcome)).toBe("400 / 1000 мг хоногт");
  });

  it("нэг удаагийн хязгаарт таслагдсаныг нэг удаагаар хэлнэ", () => {
    const outcome = outcomeWith({ kind: "absolute", scope: "per_dose", maxMg: 100 });
    expect(outcome.cappedAtMax).toBe(true);
    expect(maxDoseTitle(outcome)).toBe("Нэг удаагийн дээд хязгаарт хязгаарлагдсан");
    expect(maxDoseDetail(outcome)).toContain("нэг удаад 100 мг");
  });

  it("хязгааргүй бол хамрах хүрээгүй", () => {
    const drug = makeDrug([makeRule()]);
    const out = calculateDosage(drug, { weightKg: 20, ageMonths: 60 });
    expect(out.type === "dosage" && out.data.limitScope).toBeUndefined();
  });
});
