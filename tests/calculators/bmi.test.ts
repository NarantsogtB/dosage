import { describe, expect, it } from "vitest";
import { adultBand, bmiKgM2 } from "@/lib/calculators/bmi/bmi";
import { lmsFor, childBmi } from "@/lib/calculators/bmi/bmi-for-age";
import { normalCdf, restrictedZ, sdValue } from "@/lib/calculators/bmi/lms";
import { assessBmi } from "@/lib/calculators/bmi/assess";
import type { Sex } from "@/lib/domain/growth";

describe("БЖИ = кг/м²", () => {
  it("70 кг, 175 см → 22.9", () => expect(bmiKgM2(70, 175)).toBeCloseTo(22.857, 3));
  it("хүчингүй орц → null", () => {
    expect(bmiKgM2(0, 170)).toBeNull();
    expect(bmiKgM2(70, Number.NaN)).toBeNull();
  });
});

describe("Насанд хүрэгчийн ангилал — WHO TRS 894 Table 2.1", () => {
  const cases: readonly [number, string][] = [
    [18.4, "Жингийн дутагдал"],
    [18.5, "Хэвийн"],
    [24.99, "Хэвийн"],
    [25, "Илүүдэл жин"],
    [30, "Таргалалт I зэрэг"],
    [35, "Таргалалт II зэрэг"],
    [40, "Таргалалт III зэрэг"],
  ];
  for (const [bmi, label] of cases) it(`${bmi} → ${label}`, () => expect(adultBand(bmi).labelMn).toBe(label));
});

/** ДЭМБ-ын хэвлэсэн z-score хүснэгтийн SD баганууд (−3 … +3). */
const PUBLISHED: readonly [Sex, number, readonly number[]][] = [
  ["male", 0, [10.2, 11.1, 12.2, 13.4, 14.8, 16.3, 18.1]],
  ["female", 36, [12.1, 13.1, 14.2, 15.4, 16.8, 18.4, 20.3]],
  ["male", 120, [12.8, 13.7, 14.9, 16.4, 18.5, 21.4, 26.1]],
  ["male", 228, [15.9, 17.6, 19.6, 22.2, 25.4, 29.7, 35.5]],
  ["female", 228, [14.7, 16.5, 18.7, 21.4, 25.0, 29.7, 36.2]],
];

const SD_STEPS = [-3, -2, -1, 0, 1, 2, 3] as const;
const sdColumns = (sex: Sex, month: number): number[] =>
  SD_STEPS.map((k) => Math.round(sdValue(lmsFor(sex, month)!, k) * 10) / 10);

describe("ДЭМБ LMS хүснэгт — хэвлэсэн SD утгатай тулгах", () => {
  for (const [sex, month, sds] of PUBLISHED) {
    it(`${sex} ${month} сар`, () => expect(sdColumns(sex, month)).toEqual(sds));
  }

  it("хүснэгтийн сонголт: 23 сар → 0–2, 24 сар → 2–5 (өөр M)", () => {
    expect(lmsFor("male", 23)!.m).not.toBe(lmsFor("male", 24)!.m);
    expect(lmsFor("female", 24)!.l).toBe(-0.5684);
  });

  it("229 сар ба сөрөг нас → хүснэгтгүй", () => {
    expect(lmsFor("male", 229)).toBeUndefined();
    expect(lmsFor("male", -1)).toBeUndefined();
  });
});

describe("z-оноо ба перцентиль", () => {
  const lms = { l: -0.8419, m: 22.1883, s: 0.12948 };

  it("медиан → z 0, 50-р перцентиль", () => {
    expect(restrictedZ(lms.m, lms)).toBeCloseTo(0, 6);
    expect(normalCdf(0)).toBeCloseTo(0.5, 6);
  });

  it("Φ(±1.96) ≈ 2.5% / 97.5%", () => {
    expect(normalCdf(1.96)).toBeCloseTo(0.975, 3);
    expect(normalCdf(-1.96)).toBeCloseTo(0.025, 3);
  });

  it("|z|>3: ДЭМБ-ын restricted тооцоо (SD3-аас цааш SD2–SD3 зайгаар)", () => {
    const sd3 = sdValue(lms, 3);
    const sd2 = sdValue(lms, 2);
    expect(restrictedZ(sd3 + (sd3 - sd2), lms)).toBeCloseTo(4, 6);
    const n3 = sdValue(lms, -3);
    const n2 = sdValue(lms, -2);
    expect(restrictedZ(n3 - (n2 - n3), lms)).toBeCloseTo(-4, 6);
  });
});

const labelAt = (sex: Sex, month: number, z: number): string | undefined =>
  childBmi(sdValue(lmsFor(sex, month)!, z), sex, month)?.labelMn;

const kindOf = (ageMonths: number): string | undefined =>
  assessBmi({ weightKg: 60, heightCm: 170, ageMonths, sex: "male" })?.kind;

describe("Хүүхдийн ангилал", () => {
  it("5 хүртэл: >+1 эрсдэлтэй, >+2 илүүдэл, >+3 таргалалт, <−2 туралт", () => {
    expect(labelAt("female", 36, 1.5)).toBe("Илүүдэл жингийн эрсдэлтэй");
    expect(labelAt("female", 36, 2.5)).toBe("Илүүдэл жин");
    expect(labelAt("female", 36, 3.5)).toBe("Таргалалт");
    expect(labelAt("female", 36, -2.5)).toBe("Туралт");
  });

  it("5–19: >+1 илүүдэл, >+2 таргалалт, −2…+1 хэвийн", () => {
    expect(labelAt("male", 120, 1.5)).toBe("Илүүдэл жин");
    expect(labelAt("male", 120, 2.5)).toBe("Таргалалт");
    expect(labelAt("male", 120, 0)).toBe("Хэвийн");
    expect(labelAt("male", 120, -3.5)).toBe("Хүнд туралт");
  });

  it("ангилсны дараа z нь босго биш, жинхэнэ утга (7 нас эрэгтэй, 25 кг, 120 см → z ≈ +1.18)", () => {
    const r = childBmi(25 / 1.2 ** 2, "male", 84)!;
    expect(r.z).toBeCloseTo(1.1765, 3);
    expect(r.percentile).toBeCloseTo(88.03, 1);
    expect(r.labelMn).toBe("Илүүдэл жин");
    expect(r).not.toHaveProperty("op");
  });

  it("медиан → 50-р перцентиль", () => {
    const lms = lmsFor("male", 120)!;
    expect(childBmi(lms.m, "male", 120)!.percentile).toBeCloseTo(50, 3);
  });
});

describe("assessBmi — насны салаа", () => {
  it("228 сар → хүүхдийн лавлах, 229 → насанд хүрэгч", () => {
    expect(kindOf(228)).toBe("child");
    expect(kindOf(229)).toBe("adult");
  });

  it("бутархай сар → null (таамаглахгүй)", () => {
    expect(assessBmi({ weightKg: 12, heightCm: 90, ageMonths: 30.5, sex: "male" })).toBeNull();
  });
});
