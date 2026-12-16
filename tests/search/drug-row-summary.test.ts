import { describe, expect, it } from "vitest";
import { drugRowSummary } from "@/lib/search/drug-row-summary";
import { DRUGS } from "@/lib/data/drugs";

const byId = (id: string) => {
  const drug = DRUGS.find((d) => d.id === id);
  if (!drug) throw new Error(`fixture drug missing: ${id}`);
  return drug;
};

describe("drugRowSummary", () => {
  it("заалт + мг/кг/хон хэлбэрээр буцаана", () => {
    expect(drugRowSummary(byId("amoxicillin-clavulanate"))).toBe(
      "Ерөнхий заалт · 80–90 мг/кг/хон", // 2026-10-30: ДЭМБ AWaRe (эмчийн шийдвэр)
    );
  });

  it("дүрмийн нэгжийг (мкг, мл) мг гэж бичихгүй", () => {
    expect(drugRowSummary(byId("adrenaline"))).toContain("10 мкг/кг/тун");
    expect(drugRowSummary(byId("glucose"))).toContain("2 мл/кг/тун");
  });

  it("бүх эмд тодорхойлогдсон утга буцаана (хоосон биш)", () => {
    for (const drug of DRUGS) {
      expect(drugRowSummary(drug)).toBeTruthy();
    }
  });
});
