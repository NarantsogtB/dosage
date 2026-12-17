import type { CapScope, DoseCap } from "../../domain/dose-cap";
import type { Patient } from "../../domain/patient";
import { toPerDoseLimit } from "./to-per-dose-limit";

/**
 * Идэвхтэй (хамгийн бага) хязгаар нэг удаагийн эсвэл хоногийн хязгаараас ирсэн эсэх.
 * UI шошгыг зөв бичихэд хэрэгтэй: нэг удаагийн 1 мг-ийг «хоногийн» гэж бичихгүй.
 * Хязгааргүй бол undefined.
 */
export const bindingScope = (
  caps: readonly DoseCap[],
  patient: Patient,
  dosesPerDay: number,
  limitMg: number,
): CapScope | undefined => caps.find((cap) => toPerDoseLimit(cap, patient, dosesPerDay) === limitMg)?.scope;
