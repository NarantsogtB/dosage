import { weeksDays } from "@/lib/calculators/gestation/dates";

/** «11 7/х 1 хоног». */
export const gaText = (days: number): string => {
  const wd = weeksDays(days);
  return `${wd.weeks} 7/х ${wd.days} хоног`;
};

/** Hero: «11+1». */
export const gaShort = (days: number): string => {
  const wd = weeksDays(days);
  return `${wd.weeks}+${wd.days}`;
};

/** "2026-10-08" → "2026.10.08". */
export const dateText = (iso: string): string => iso.replaceAll("-", ".");

/** Төхөөрөмжийн өнөөдрийн огноо "YYYY-MM-DD" (орон нутгийн цагаар). */
export const localToday = (): string => {
  const now = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
};
