import type { Patient } from "../../domain/patient";
import { firstWindowHoursLeft, laterWindow, rateOver } from "./elapsed";

/**
 * Parkland-ын коэффициент, мл/кг/БНГТ%.
 *
 * ✅ ЭХ СУРВАЛЖ: mn-burns-2015, 70–73 хуудас, Хүснэгт 3
 *    «Паркланд — 4 мл/кг/гэмтлийн хувь, талыг нь эхний 8 цагт»
 *
 * Өмнө нь ANZBA-ийн 3 мл/кг/% байж магадгүй гэж эргэлзсэн — энэ эх
 * сурвалж 4 гэж баталсан.
 */
export const PARKLAND_ML_PER_KG_PERCENT = 4;

/** Эхний хагасыг өгөх цагийн тоо. */
export const FIRST_HALF_HOURS = 8;

export interface ParklandResult {
  readonly totalMl: number;
  readonly firstHalfMl: number;
  readonly secondHalfMl: number;
  /** Эхний 8 цагаас ҮЛДСЭН цаг (осол болсноос тоолно). 8 цаг өнгөрсөн бол null. */
  readonly firstHalfHoursLeft: number | null;
  /** Эхний хагасын хурд үлдсэн цагт. 8 цаг өнгөрсөн бол null — эх сурвалж заагаагүй. */
  readonly firstHalfRateMlPerHour: number | null;
  readonly secondHalfRateMlPerHour: number | null;
}

const SECOND_HALF_HOURS = 16;

/**
 * Parkland: 4 мл × жин(кг) × БНГТ%. Эхний хагасыг осол болсноос хойш 8 цагт,
 * үлдсэнийг дараагийн 16 цагт.
 *
 * ⚠️ Энэ нь ЗӨВХӨН сэхээний шингэн — тэтгэх шингэнийг НЭМЖ тооцоолно.
 * ⚠️ Хугацааг ОСОЛ БОЛСОН цагаас тоолно, эмнэлэгт ирсэн цагаас биш
 *    (EMSB 2024, х.55; RCH «Burns – acute management»). Хоцорч ирсэн бол
 *    эхний хагасыг 8 цагийн ҮЛДСЭН хугацаанд өгнө (`hoursSinceBurn`).
 */
export const parkland = (
  patient: Patient,
  tbsaPercent: number,
  hoursSinceBurn = 0,
): ParklandResult => {
  const totalMl = PARKLAND_ML_PER_KG_PERCENT * patient.weightKg * tbsaPercent;
  const half = totalMl / 2;
  const hoursLeft = firstWindowHoursLeft(hoursSinceBurn);
  return {
    totalMl,
    firstHalfMl: half,
    secondHalfMl: half,
    firstHalfHoursLeft: hoursLeft,
    firstHalfRateMlPerHour: rateOver(half, hoursLeft),
    secondHalfRateMlPerHour: rateOver(half, laterWindow(hoursLeft, SECOND_HALF_HOURS)),
  };
};
