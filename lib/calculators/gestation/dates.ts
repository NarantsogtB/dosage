/** Огнооны цэвэр тооцоо (UTC, цагийн бүсээс хамаарахгүй). */

const MS_PER_DAY = 86_400_000;
const ISO_DATE = /^(\d{4})-(\d{2})-(\d{2})$/;

/** "YYYY-MM-DD" → эриний өдрийн дугаар. Хүчингүй бол null. */
export const dayNumber = (iso: string): number | null => {
  const m = ISO_DATE.exec(iso);
  if (!m) return null;
  const ms = Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  const back = new Date(ms).toISOString().slice(0, 10);
  return back === iso ? ms / MS_PER_DAY : null;
};

/** Өдрийн дугаар → "YYYY-MM-DD". */
export const isoDate = (day: number): string => new Date(day * MS_PER_DAY).toISOString().slice(0, 10);

const DAYS_PER_WEEK = 7;

/** Хоног → { долоо хоног, хоног }. */
export const weeksDays = (days: number): { weeks: number; days: number } => ({
  weeks: Math.floor(days / DAYS_PER_WEEK),
  days: days % DAYS_PER_WEEK,
});
