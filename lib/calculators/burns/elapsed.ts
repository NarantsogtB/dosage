/**
 * Осол болсноос хойш өнгөрсөн цагаас эхний 8 цагийн цонхны үлдэгдэл.
 *
 * ЭХ СУРВАЛЖ: шингэний хэрэгцээг ОСОЛ БОЛСОН цагаас тоолно, эмнэлэгт ирсэн
 * цагаас биш — EMSB Course Manual 2024 (19-р хэвлэл), х.55; RCH Melbourne
 * «Burns – acute management»; mn-burns-2015 х.70–73 («талыг нь эхний 8 цагт»).
 * Тиймээс хоцорч ирсэн өвчтөнд эхний хагас нь 8 − өнгөрсөн цагт багтана.
 *
 * ⚠️ 8 ба түүнээс дээш цаг өнгөрсөн бол null: эх сурвалжууд энэ үеийн хурдыг
 *    заагаагүй («delayed resuscitation → discuss with specialist team», RCH).
 *    Хурд зохиохгүй — UI анхааруулга харуулна.
 */
export const FIRST_WINDOW_HOURS = 8;

/** Оролтыг шалгана: тоо биш, сөрөг бол 0 (осол дөнгөж болсон) гэж үзнэ. */
export const normalizeHours = (hours: number): number =>
  Number.isFinite(hours) && hours > 0 ? hours : 0;

export const firstWindowHoursLeft = (hoursSinceBurn: number): number | null => {
  const left = FIRST_WINDOW_HOURS - normalizeHours(hoursSinceBurn);
  return left > 0 ? left : null;
};

/** Эзэлхүүнийг цагт хуваана; цонх хаагдсан (null) бол хурд ч null. */
export const rateOver = (volume: number, hours: number | null): number | null =>
  hours === null ? null : volume / hours;

/** Эхний цонх хаагдсан бол дараагийн тогтмол цонхны хурдыг ч харуулахгүй. */
export const laterWindow = (hoursLeft: number | null, hours: number): number | null =>
  hoursLeft === null ? null : hours;
