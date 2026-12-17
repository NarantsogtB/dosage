import type { Lms } from "../../domain/growth";

/**
 * ДЭМБ-ын LMS арга (WHO Child Growth Standards 2006, Methods ch. 7;
 * WHO 2007 reference computation.pdf):
 *   z = ((y/M)^L − 1) / (L·S)
 * Жинд суурилсан үзүүлэлтэд (БЖИ-нас мөн) |z| > 3 үед «restricted» тооцоо:
 *   SDk = M·(1 + L·S·k)^(1/L)
 *   z > 3:  z* = 3 + (y − SD3) / (SD3 − SD2)
 *   z < −3: z* = −3 + (y − SD−3) / (SD−2 − SD−3)
 */

const EDGE = 3;

const rawZ = (y: number, { l, m, s }: Lms): number => (Math.pow(y / m, l) - 1) / (l * s);

/** LMS муруйн k-р SD-ийн утга. */
export const sdValue = ({ l, m, s }: Lms, k: number): number => m * Math.pow(1 + l * s * k, 1 / l);

const beyond = (y: number, lms: Lms, sign: 1 | -1): number => {
  const sd3 = sdValue(lms, sign * EDGE);
  const sd2 = sdValue(lms, sign * (EDGE - 1));
  return sign * EDGE + (y - sd3) / Math.abs(sd3 - sd2);
};

export const restrictedZ = (y: number, lms: Lms): number => {
  const z = rawZ(y, lms);
  if (Math.abs(z) <= EDGE) return z;
  return beyond(y, lms, z > 0 ? 1 : -1);
};

// Abramowitz & Stegun 7.1.26 (алдаа < 1.5e-7).
const A = [0.254829592, -0.284496736, 1.421413741, -1.453152027, 1.061405429] as const;
const P = 0.3275911;

const erfPositive = (x: number): number => {
  const t = 1 / (1 + P * x);
  const poly = A.reduceRight((acc, a) => acc * t + a * t, 0);
  return 1 - poly * Math.exp(-x * x);
};

/** Стандарт хэвийн тархалтын CDF Φ(z) → перцентиль = 100·Φ(z). */
export const normalCdf = (z: number): number => {
  const e = erfPositive(Math.abs(z) / Math.SQRT2);
  return z >= 0 ? (1 + e) / 2 : (1 - e) / 2;
};
