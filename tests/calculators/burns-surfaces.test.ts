import { describe, expect, it } from "vitest";
import type { BodyRegionId } from "@/lib/domain/body-region";
import { totalBsaPercent } from "@/lib/calculators/burns/tbsa";
import { LUND_BROWDER } from "@/lib/data/burns/lund-browder";
import { isTwoSided, SURFACE_SHARE } from "@/lib/data/burns/surfaces";
import { BACK_REGIONS, FRONT_REGIONS } from "@/components/burns/body-paths";
import { keyOf, toSelection } from "@/components/burns/use-burn-selections";

const ALL_REGIONS = Object.keys(LUND_BROWDER) as BodyRegionId[];

describe("Урд / ар талын хувь (Lund-Browder)", () => {
  it.each(ALL_REGIONS)("«%s»: урд + ар = 1", (region) => {
    const share = SURFACE_SHARE[region];
    expect(share.front + share.back).toBe(1);
  });

  it("тал дээр зурагдсан бүс л тэр талдаа хувьтай", () => {
    for (const region of ALL_REGIONS) {
      expect(SURFACE_SHARE[region].front > 0).toBe(FRONT_REGIONS.includes(region));
      expect(SURFACE_SHARE[region].back > 0).toBe(BACK_REGIONS.includes(region));
    }
  });

  it("толгой, мөч хоёр талтай; их бие, өгзөг, бэлэг эрхтэн нэг талтай", () => {
    expect(isTwoSided("head")).toBe(true);
    expect(isTwoSided("thigh_left")).toBe(true);
    expect(isTwoSided("trunk_anterior")).toBe(false);
    expect(isTwoSided("buttock_left")).toBe(false);
    expect(isTwoSided("genitalia")).toBe(false);
  });
});

const everySurface = (region: BodyRegionId) =>
  (["front", "back"] as const)
    .filter((surface) => SURFACE_SHARE[region][surface] > 0)
    .map((surface) => toSelection([keyOf(region, surface), "partial"]));

describe("Тал бүрийн сонголт → БНГТ%", () => {
  const burn = (region: BodyRegionId, surface: "front" | "back") =>
    toSelection([keyOf(region, surface), "partial"]);

  it("5 настайн нүүр (толгойн урд тал) = 6.5%, 13% биш", () => {
    expect(totalBsaPercent([burn("head", "front")], "y5")).toBe(6.5);
  });

  it("урд + ар = бүтэн толгой", () => {
    expect(totalBsaPercent([burn("head", "front"), burn("head", "back")], "y5")).toBe(13);
  });

  it("10 настайн гуяны урд тал = B = 4.25% (0.1-д дугуйрахгүй)", () => {
    expect(totalBsaPercent([burn("thigh_left", "front")], "y10")).toBe(4.25);
  });

  it("сарвууны нэг тал = 1.25%", () => {
    expect(totalBsaPercent([burn("hand_right", "back")], "adult")).toBe(1.25);
  });

  it("их биеийн урд = 13% бүтнээр", () => {
    expect(totalBsaPercent([burn("trunk_anterior", "front")], "adult")).toBe(13);
  });

  it("бүх бүсийн бүх талыг будвал 100%", () => {
    const all = ALL_REGIONS.flatMap(everySurface);
    expect(totalBsaPercent(all, "y1")).toBe(100);
  });
});
