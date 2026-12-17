import { describe, expect, it } from "vitest";
import {
  compareAtScan,
  datingFromCrl,
  datingFromLmp,
  gaDaysFromCrl,
  redating,
} from "@/lib/calculators/gestation/dating";
import { dayNumber, weeksDays } from "@/lib/calculators/gestation/dates";
import { chooseDating } from "@/lib/calculators/gestation/choose";

describe("СТС-ээр — ACOG CO 700 (ТХ = СТС + 280 хоног)", () => {
  it("2026-01-01 → 2026-03-12-нд 10 7/х 0 хоног, ТХ 2026-10-08", () => {
    expect(datingFromLmp("2026-01-01", "2026-03-12")).toEqual({ gaDays: 70, edd: "2026-10-08" });
  });

  it("өндөр жил: 2028-01-01 → ТХ 2028-10-07", () => {
    expect(datingFromLmp("2028-01-01", "2028-01-01")?.edd).toBe("2028-10-07");
  });

  it("ирээдүйн огноо, 44 7/х-оос хол, хүчингүй огноо → null", () => {
    expect(datingFromLmp("2026-03-13", "2026-03-12")).toBeNull();
    expect(datingFromLmp("2025-01-01", "2026-03-12")).toBeNull();
    expect(datingFromLmp("2026-02-30", "2026-03-12")).toBeNull();
  });
});

describe("CRL — INTERGROWTH-21st (Papageorghiou 2014)", () => {
  it("45 мм → 78.2 хоног (11 7/х 1 хоног)", () => {
    expect(gaDaysFromCrl(45)).toBeCloseTo(78.18, 2);
  });

  it("15 ба 84 мм хүлээн авна, 14.9 ба 84.1 мм → null", () => {
    expect(gaDaysFromCrl(15)).not.toBeNull();
    expect(gaDaysFromCrl(84)).not.toBeNull();
    expect(gaDaysFromCrl(14.9)).toBeNull();
    expect(gaDaysFromCrl(84.1)).toBeNull();
  });

  it("хэмжсэн өдрөөс хойш өдөр нэмэгдэнэ, ТХ = эхлэл + 280", () => {
    const res = datingFromCrl(45, "2026-03-01", "2026-03-08")!;
    expect(res.gaDays).toBe(78 + 7);
    expect(dayNumber(res.edd)! - dayNumber("2026-03-01")!).toBe(280 - 78);
  });

  it("хэмжсэн өдөр ирээдүйд → null", () => {
    expect(datingFromCrl(45, "2026-03-09", "2026-03-08")).toBeNull();
  });
});

describe("Шинэчлэх эсэх — ACOG CO 700 Table 1", () => {
  it("<9 7/х: >5 хоног зөрвөл ЭХО", () => {
    expect(redating(66, 60)).toEqual({ diffDays: 6, maxDiffDays: 5, useUltrasound: true });
    expect(redating(65, 60)!.useUltrasound).toBe(false);
  });

  it("9 0/7 – 15 6/7: >7 хоног зөрвөл ЭХО", () => {
    expect(redating(70, 76)!.useUltrasound).toBe(false);
    expect(redating(70, 78)!.useUltrasound).toBe(true);
  });

  it("СТС ба CRL-ийг хэмжсэн өдрөөр харьцуулна", () => {
    expect(compareAtScan("2026-01-01", 45, "2026-03-12")).toEqual({ diffDays: 8, maxDiffDays: 7, useUltrasound: true });
  });
});

describe("7/х + хоног", () => {
  it("78 → 11 7/х 1 хоног", () => expect(weeksDays(78)).toEqual({ weeks: 11, days: 1 }));
});

describe("chooseDating — аль хугацааг баримтлах", () => {
  const base = { lmp: "2026-01-01", crlMm: 45, scanDate: "2026-03-12", today: "2026-03-12" };

  it("зөрүү 8 > 7 → ЭХО", () => {
    const res = chooseDating(base);
    expect(res.basis).toBe("us");
    expect(res.usGaAtScan).toBe(78);
    expect(res.crlBelowPreferred).toBe(false);
  });

  it("зөрүү бага → СТС", () => {
    expect(chooseDating({ ...base, crlMm: 40 }).basis).toBe("lmp");
  });

  it("зөвхөн СТС, зөвхөн ЭХО", () => {
    expect(chooseDating({ ...base, crlMm: null }).basis).toBe("lmp");
    expect(chooseDating({ ...base, lmp: "" }).basis).toBe("us");
  });

  it("CRL < 45 мм → анхааруулга, мужаас гадна → ЭХО-гүй", () => {
    expect(chooseDating({ ...base, crlMm: 30 }).crlBelowPreferred).toBe(true);
    expect(chooseDating({ ...base, crlMm: 90 }).us).toBeNull();
  });
});
