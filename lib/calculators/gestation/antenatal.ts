import { ADMIT_AT_WEEK, ANTENATAL_VISITS, type AntenatalVisit } from "../../data/gestation/antenatal";
import { LMP_TO_EDD_DAYS } from "../../data/gestation/dating";
import { dayNumber, isoDate } from "./dates";

const DAYS_PER_WEEK = 7;

export type VisitStatus = "past" | "next" | "upcoming";

export interface ScheduledVisit {
  readonly visit: AntenatalVisit;
  /** Товлосон огноо "YYYY-MM-DD" (dueWeek 7/х 0 хоног). */
  readonly date: string;
  readonly status: VisitStatus;
}

export interface AntenatalSchedule {
  readonly visits: readonly ScheduledVisit[];
  /** 41 7/х хүрсэн — эмнэлэгт хэвтүүлэх. */
  readonly admitNow: boolean;
}

/** untilWeek-ийн 6 дахь хоног өнгөрсөн бол үзлэг өнгөрсөн. */
const isPast = (visit: AntenatalVisit, gaDays: number): boolean => gaDays > visit.untilWeek * DAYS_PER_WEEK + 6;

const statusOf = (past: boolean, firstOpen: boolean): VisitStatus => {
  if (past) return "past";
  return firstOpen ? "next" : "upcoming";
};

/**
 * Хугацаа ба төрөх хугацаанаас А/292-ын 8 үзлэгийн огноо, төлөв.
 * Огноо = ТХ − 280 + dueWeek × 7. Хүчингүй ТХ бол null.
 */
export const antenatalSchedule = (gaDays: number, edd: string): AntenatalSchedule | null => {
  const eddDay = dayNumber(edd);
  if (eddDay === null) return null;
  const start = eddDay - LMP_TO_EDD_DAYS;
  const firstOpen = ANTENATAL_VISITS.findIndex((v) => !isPast(v, gaDays));
  const visits = ANTENATAL_VISITS.map((visit, i) => ({
    visit,
    date: isoDate(start + visit.dueWeek * DAYS_PER_WEEK),
    status: statusOf(isPast(visit, gaDays), i === firstOpen),
  }));
  return { visits, admitNow: gaDays >= ADMIT_AT_WEEK * DAYS_PER_WEEK };
};
