import { describe, expect, it } from "vitest";
import { weightForAge, weightLmsFor } from "@/lib/calculators/bmi/weight-for-age";
import { growthChartFor, windowFor } from "@/lib/calculators/bmi/growth-chart";
import { sdValue } from "@/lib/calculators/bmi/lms";
import type { Sex } from "@/lib/domain/growth";

/** ДЭМБ-ын хэвлэсэн weight-for-age z-score хүснэгтийн SD баганууд (−3 … +3). */
const PUBLISHED: readonly [Sex, number, readonly number[]][] = [
  ["male", 0, [2.1, 2.5, 2.9, 3.3, 3.9, 4.4, 5.0]],
  ["male", 60, [12.4, 14.1, 16.0, 18.3, 21.0, 24.2, 27.9]],
  ["female", 24, [8.1, 9.0, 10.2, 11.5, 13.0, 14.8, 17.0]],
  ["male", 61, [12.7, 14.4, 16.3, 18.5, 21.1, 24.2, 27.8]],
  ["female", 120, [20.3, 23.3, 27.0, 31.9, 38.2, 46.9, 59.2]],
];

const SD_STEPS = [-3, -2, -1, 0, 1, 2, 3] as const;
const sdColumns = (sex: Sex, month: number): number[] =>
  SD_STEPS.map((k) => Math.round(sdValue(weightLmsFor(sex, month)!, k) * 10) / 10);
const zOf = (curve: { readonly z: number }): number => curve.z;

describe("Жин-насны LMS — ДЭМБ-ын хэвлэсэн SD баганатай таарна", () => {
  for (const [sex, month, sd] of PUBLISHED) {
    it(`${sex} ${month} сар`, () => expect(sdColumns(sex, month)).toEqual(sd));
  }
  it("хүснэгтийн гадна → undefined", () => {
    expect(weightLmsFor("male", 121)).toBeUndefined();
    expect(weightLmsFor("female", -1)).toBeUndefined();
  });
});

describe("weightForAge", () => {
  it("медиан жин → z ≈ 0, 50-р перцентиль, ангилалгүй", () => {
    const r = weightForAge(9.6483, "male", 12)!;
    expect(r.z).toBeCloseTo(0, 3);
    expect(r.percentile).toBeCloseTo(50, 1);
    expect(r.labelMn).toBeNull();
    expect(r.useBmi).toBe(false);
  });
  it("−2 SD-ээс доош → Жингийн дутагдал; −3-аас доош → хүнд", () => {
    const lms = weightLmsFor("female", 24)!;
    expect(weightForAge(sdValue(lms, -2.5), "female", 24)!.labelMn).toBe("Жингийн дутагдал");
    expect(weightForAge(sdValue(lms, -3) - 0.3, "female", 24)!.labelMn).toBe("Жингийн хүнд дутагдал");
  });
  it("0–60 сард z > +1 → БЖИ-насаар дүгнэнэ", () => {
    const lms = weightLmsFor("male", 36)!;
    expect(weightForAge(sdValue(lms, 1.5), "male", 36)!.useBmi).toBe(true);
  });
  it("61–120 сард ангилал, БЖИ зөвлөмжгүй — зөвхөн z", () => {
    const lms = weightLmsFor("male", 84)!;
    const r = weightForAge(sdValue(lms, -2.5), "male", 84)!;
    expect(r.z).toBeCloseTo(-2.5, 6);
    expect(r.labelMn).toBeNull();
    expect(r.useBmi).toBe(false);
  });
  it("|z| > 3 үед restricted тооцоо", () => {
    const lms = weightLmsFor("male", 60)!;
    const sd3 = sdValue(lms, 3);
    const sd2 = sdValue(lms, 2);
    expect(weightForAge(sd3 + (sd3 - sd2), "male", 60)!.z).toBeCloseTo(4, 6);
  });
  it("120 сараас дээш, эсвэл жин ≤ 0 → null", () => {
    expect(weightForAge(30, "male", 121)).toBeNull();
    expect(weightForAge(0, "male", 12)).toBeNull();
  });
});

describe("Графикийн цонх насаар", () => {
  const cases: readonly [number, string, number, number][] = [
    [0, "weight", 0, 24],
    [24, "weight", 0, 24],
    [25, "weight", 24, 60],
    [60, "weight", 24, 60],
    [61, "weight", 61, 120],
    [120, "weight", 61, 120],
    [121, "bmi", 61, 228],
    [228, "bmi", 61, 228],
  ];
  for (const [age, indicator, from, to] of cases) {
    it(`${age} сар → ${indicator} ${from}–${to}`, () => expect(windowFor(age)).toEqual({ indicator, from, to }));
  }
  it("228-аас дээш → цонхгүй", () => expect(windowFor(229)).toBeUndefined());
});

describe("growthChartFor", () => {
  it("8 сартай хүү: 0–24 сарын жин-насны 7 муруй, цэг", () => {
    const chart = growthChartFor({ sex: "male", ageMonths: 8, weightKg: 8.4, bmi: null })!;
    expect(chart.indicator).toBe("weight");
    expect(chart.curves.map(zOf)).toEqual([-3, -2, -1, 0, 1, 2, 3]);
    expect(chart.curves[3].points).toHaveLength(25);
    expect(chart.curves[3].points[0][1]).toBeCloseTo(3.3464, 4);
    expect(chart.point).toEqual([8, 8.4]);
  });
  it("12 настай: БЖИ-насны график, БЖИ шаардана", () => {
    expect(growthChartFor({ sex: "female", ageMonths: 144, weightKg: 40, bmi: null })).toBeNull();
    const chart = growthChartFor({ sex: "female", ageMonths: 144, weightKg: 40, bmi: 18.2 })!;
    expect(chart.indicator).toBe("bmi");
    expect(chart.curves[0].points).toHaveLength(228 - 61 + 1);
    expect(chart.point).toEqual([144, 18.2]);
  });
  it("насанд хүрэгч → null", () => expect(growthChartFor({ sex: "male", ageMonths: 240, weightKg: 70, bmi: 22 })).toBeNull());
});
