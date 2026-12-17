/** Хүйс — ДЭМБ-ын өсөлтийн хүснэгт хүйсээр тусдаа. */
export type Sex = "male" | "female";

/** LMS хүснэгтийн нэг мөр: [нас (сар), L (Box-Cox), M (медиан), S (хэлбэлзлийн коэффициент)]. */
export type LmsRow = readonly [month: number, l: number, m: number, s: number];

/** Тодорхой насанд хамаарах LMS параметр. */
export interface Lms {
  readonly l: number;
  readonly m: number;
  readonly s: number;
}
