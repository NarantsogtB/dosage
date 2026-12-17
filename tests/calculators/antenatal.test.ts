import { describe, expect, it } from "vitest";
import { antenatalSchedule, type ScheduledVisit, type VisitStatus } from "@/lib/calculators/gestation/antenatal";
import { ADMIT_AT_WEEK, ANTENATAL_SOURCES, ANTENATAL_VISITS, SCAN_SOURCES, type AntenatalVisit } from "@/lib/data/gestation/antenatal";
import { SOURCES } from "@/lib/data/sources/registry";
import type { SourceRef } from "@/lib/domain/source";

// СТС 2026-01-01 → ТХ 2026-10-08 (gestation.test.ts-тэй ижил).
const EDD = "2026-10-08";

const weekLabel = (v: AntenatalVisit): string => v.weekLabel;
const visitNo = (v: AntenatalVisit): number => v.n;
const isObgyn = (v: AntenatalVisit): boolean => Boolean(v.obgyn);
const dateOf = (s: ScheduledVisit): string => s.date;
const statusOf = (s: ScheduledVisit): VisitStatus => s.status;
const statuses = (gaDays: number): VisitStatus[] => antenatalSchedule(gaDays, EDD)?.visits.map(statusOf) ?? [];
const hasScreening = (v: AntenatalVisit): boolean => Boolean(v.screening?.length);
const isLocated = (ref: SourceRef): boolean => Boolean(SOURCES[ref.sourceId] && ref.locator);
const isRegistered = (ref: SourceRef): boolean => Boolean(SOURCES[ref.sourceId] && ref.locator && ref.quotedValue);

describe("Жирэмсний хяналтын хуваарь — ЭМС А/292, Хүснэгт 1", () => {
  it("8 үзлэг: ≤10, 20, 24, 28, 32, 36, 38, 39–40 7/х", () => {
    expect(ANTENATAL_VISITS.map(weekLabel)).toEqual(["≤10", "20", "24", "28", "32", "36", "38", "39–40"]);
  });

  it("эх барих эмэгтэйчүүдийн эмч №2, №5-д үзнэ", () => {
    expect(ANTENATAL_VISITS.filter(isObgyn).map(visitNo)).toEqual([2, 5]);
  });

  it("эх сурвалж бүртгэлтэй, байршил ба ишлэлтэй", () => {
    expect(Object.values(ANTENATAL_SOURCES).every(isRegistered)).toBe(true);
  });

  it("NT, хамрын яс зөвхөн №1-д, ISUOG 2023-ын байршилтай", () => {
    expect(ANTENATAL_VISITS.filter(hasScreening).map(visitNo)).toEqual([1]);
    expect(Object.values(SCAN_SOURCES).every(isLocated)).toBe(true);
  });
});

describe("Хуваарийн огноо, төлөв", () => {
  it("огноо = СТС + долоо хоног × 7", () => {
    expect(antenatalSchedule(70, EDD)?.visits.map(dateOf)).toEqual([
      "2026-03-12",
      "2026-05-21",
      "2026-06-18",
      "2026-07-16",
      "2026-08-13",
      "2026-09-10",
      "2026-09-24",
      "2026-10-01",
    ]);
  });

  it("10+6 хүртэл №1 дараагийнх; 11+0-ээс №2", () => {
    expect(statuses(76)[0]).toBe("next");
    expect(statuses(77).slice(0, 3)).toEqual(["past", "next", "upcoming"]);
  });

  it("40+6 хүртэл №8 дараагийнх, дараа нь бүгд өнгөрсөн", () => {
    expect(statuses(286)[7]).toBe("next");
    expect(statuses(287)).toEqual(Array<VisitStatus>(8).fill("past"));
  });

  it("41 7/х хүрвэл эмнэлэгт хэвтүүлэх", () => {
    expect(ADMIT_AT_WEEK).toBe(41);
    expect(antenatalSchedule(286, EDD)?.admitNow).toBe(false);
    expect(antenatalSchedule(287, EDD)?.admitNow).toBe(true);
  });

  it("хүчингүй ТХ → null", () => {
    expect(antenatalSchedule(70, "2026-02-30")).toBeNull();
  });
});
