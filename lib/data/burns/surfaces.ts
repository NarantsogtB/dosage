import type { BodyRegionId, BurnSurface } from "../../domain/body-region";

/**
 * Бүс бүрийн урд / ар талын хувь (бүтэн бүсийн бутархай).
 *
 * ═══ ЭХ СУРВАЛЖ ═══
 *
 * Lund-Browder-ийн диаграм нь бүсийг урд, ар талаар нь тусад нь будна:
 *   1. Miminas DA. A critical evaluation of the Lund and Browder chart.
 *      Wounds UK: «A – 1/2 of head · B – 1/2 of one thigh · C – 1/2 of one leg».
 *   2. Joint Trauma System (US DoD). Adult Lund Browder Burn Estimate & Diagram,
 *      2025 — нийт / урд / ар багана: хүзүү 2 = 1 + 1, дээд мөч 4 = 2 + 2,
 *      шуу 3 = 1.5 + 1.5, сарвуу 2.5 = 1.25 + 1.25, тавхай 3.5 = 1.75 + 1.75,
 *      толгой, гуя, шилбэ тэнцүү хагас; их биеийн урд/ар тусдаа бүс; өгзөг зөвхөн
 *      ар, бэлэг эрхтэн зөвхөн урд.
 *
 * Тиймээс хоёр талаас харагддаг бүс бүр тал тус бүрдээ 0.5. Нэг талаас л
 * харагддаг бүс (их бие, өгзөг, бэлэг эрхтэн) тухайн талдаа 1.
 *
 * ⚠️ Бүс бүрийн урд + ар = ЯГ 1 (тест). Эс бөгөөс хоёр талыг будахад
 *    БНГТ% бүтэн бүсээс зөрнө.
 */
export type SurfaceShare = Readonly<Record<BurnSurface, number>>;

const BOTH: SurfaceShare = { front: 0.5, back: 0.5 };
const FRONT_ONLY: SurfaceShare = { front: 1, back: 0 };
const BACK_ONLY: SurfaceShare = { front: 0, back: 1 };

export const SURFACE_SHARE: Readonly<Record<BodyRegionId, SurfaceShare>> = {
  head: BOTH,
  neck: BOTH,
  trunk_anterior: FRONT_ONLY,
  trunk_posterior: BACK_ONLY,
  buttock_left: BACK_ONLY,
  buttock_right: BACK_ONLY,
  genitalia: FRONT_ONLY,
  upper_arm_left: BOTH,
  upper_arm_right: BOTH,
  forearm_left: BOTH,
  forearm_right: BOTH,
  hand_left: BOTH,
  hand_right: BOTH,
  thigh_left: BOTH,
  thigh_right: BOTH,
  leg_left: BOTH,
  leg_right: BOTH,
  foot_left: BOTH,
  foot_right: BOTH,
};

/** Хоёр талаас харагддаг бүс эсэх — жагсаалтад «урд тал / ар тал» гэж нэмэх эсэх. */
export const isTwoSided = (region: BodyRegionId): boolean =>
  SURFACE_SHARE[region].front > 0 && SURFACE_SHARE[region].back > 0;
