import { describe, expect, it } from "vitest";
import { firstWindowHoursLeft, normalizeHours } from "@/lib/calculators/burns/elapsed";
import { galveston } from "@/lib/calculators/burns/galveston";
import { parkland } from "@/lib/calculators/burns/parkland";

const child = { weightKg: 20, ageMonths: 60 };

describe("Осол болсноос өнгөрсөн цаг", () => {
  it("хоосон, сөрөг, NaN бол 0", () => {
    expect(normalizeHours(Number.NaN)).toBe(0);
    expect(normalizeHours(-2)).toBe(0);
    expect(firstWindowHoursLeft(0)).toBe(8);
  });

  it("3 цаг өнгөрсөн бол эхний цонхонд 5 цаг үлдэнэ", () => {
    expect(firstWindowHoursLeft(3)).toBe(5);
  });

  it("8 ба түүнээс дээш бол цонх хаагдсан (null)", () => {
    expect(firstWindowHoursLeft(8)).toBeNull();
    expect(firstWindowHoursLeft(12)).toBeNull();
  });
});

describe("Parkland — хоцорч ирсэн", () => {
  it("цаг оруулаагүй бол хуучнаар: 1200 мл / 8 ц = 150 мл/ц", () => {
    const result = parkland(child, 30);
    expect(result.firstHalfRateMlPerHour).toBe(150);
    expect(result.secondHalfRateMlPerHour).toBe(75);
  });

  it("3 цагийн дараа ирвэл эхний хагас 5 цагт: 1200 / 5 = 240 мл/ц", () => {
    const result = parkland(child, 30, 3);
    expect(result.firstHalfMl).toBe(1200);
    expect(result.firstHalfHoursLeft).toBe(5);
    expect(result.firstHalfRateMlPerHour).toBe(240);
    expect(result.secondHalfRateMlPerHour).toBe(75);
  });

  it("8+ цаг өнгөрсөн бол хурд зохиохгүй — нийт эзэлхүүн хэвээр", () => {
    const result = parkland(child, 30, 9);
    expect(result.totalMl).toBe(2400);
    expect(result.firstHalfRateMlPerHour).toBeNull();
    expect(result.secondHalfRateMlPerHour).toBeNull();
  });
});

describe("Гальвестон — хоцорч ирсэн", () => {
  const withHeight = { ...child, heightCm: 110 };

  it("2 цагийн дараа эхний ½ нь 6 цагт", () => {
    const result = galveston(withHeight, 30, 2);
    if (!result) throw new Error("тооцоолол амжилтгүй");
    expect(result.firstHoursLeft).toBe(6);
    expect(result.firstRateMlPerHour).toBeCloseTo(result.firstBlockMl / 6, 6);
    expect(result.laterRateMlPerHour).toBeCloseTo(result.laterBlockMl / 8, 6);
  });

  it("8+ цаг бол хурд null", () => {
    const result = galveston(withHeight, 30, 8);
    expect(result?.firstRateMlPerHour).toBeNull();
    expect(result?.laterRateMlPerHour).toBeNull();
  });
});
