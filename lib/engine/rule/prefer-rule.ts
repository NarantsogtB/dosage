import type { DosingRule } from "../../domain/dosing-rule";
import { isExactIndication } from "./is-exact-indication";

/**
 * Сонголтын эрэмбэ:
 *   1. Заалтад ЯГ тохирсон дүрэм
 *   2. isDefault тэмдэглэгээтэй дүрэм
 *   3. Эхний тохирсон дүрэм — ЗӨВХӨН эмд үндсэн (`isDefault`) дүрэм огт байхгүй бол
 *
 * Үндсэн дүрэм нь өвчтөнд (нас, жин) тохирохгүй бол өөр заалтын тунг ОРЛУУЛЖ өгөхгүй:
 * нярайд цефтриаксоны ерөнхий тун хориотой үед «цусан суулга»-ын тун чимээгүй
 * гардаг байв (2026-12-18, эмч баталсан).
 *
 * Эрэмбэ чухал: "дунд чихний үрэвсэл" гэж зааж өгөөд ерөнхий дүрмээр
 * тооцоолвол эмч 80 мг/кг/өдөр хүлээж байхад 45 авна.
 */
const firstOf = (rules: readonly DosingRule[], hasDefault: boolean): DosingRule | undefined =>
  hasDefault ? undefined : rules[0];

/** `hasDefault` — эмд (өвчтөнд тохирох эсэхээс үл хамааран) үндсэн дүрэм бий эсэх. */
export const preferRule = (
  rules: readonly DosingRule[],
  hasDefault: boolean,
  indicationCode?: string,
): DosingRule | undefined =>
  rules.find((rule) => isExactIndication(rule, indicationCode)) ??
  rules.find((rule) => rule.isDefault) ??
  firstOf(rules, hasDefault);
