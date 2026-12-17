/** Хүндийн шалгуур: II зэргийн түлэгдэл ≥10% (mn-burns-2015, х.42). */
export const SEVERE_TBSA = 10;

/** «20», «12.5», «6.25» — 2 хүртэл оронтой (нэг талын хувь 0.25-ийн алхамтай). */
export const tbsaText = (tbsa: number): string => `${Math.round(tbsa * 100) / 100}`;
