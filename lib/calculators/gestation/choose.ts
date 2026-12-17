import { CRL_PREFERRED_MIN_MM } from "../../data/gestation/dating";
import { compareAtScan, datingFromCrl, datingFromLmp, gaDaysFromCrl, type Dating, type Redating } from "./dating";

export interface DatingInput {
  /** "YYYY-MM-DD" эсвэл "" */
  readonly lmp: string;
  /** мм, эсвэл null */
  readonly crlMm: number | null;
  readonly scanDate: string;
  readonly today: string;
}

export type Basis = "lmp" | "us";

export interface DatingResult {
  readonly lmp: Dating | null;
  readonly us: Dating | null;
  /** ЭХО хийсэн өдрийн CRL-ийн хугацаа, бүхэл хоног. */
  readonly usGaAtScan: number | null;
  readonly compare: Redating | null;
  readonly basis: Basis | null;
  /** CRL < 45 мм (ISUOG-ийн зөвлөсөн мужаас доош). */
  readonly crlBelowPreferred: boolean;
}

const roundOrNull = (value: number | null): number | null => (value === null ? null : Math.round(value));

const usDating = (input: DatingInput): Dating | null =>
  input.crlMm === null ? null : datingFromCrl(input.crlMm, input.scanDate, input.today);

const compareOf = (input: DatingInput): Redating | null =>
  input.crlMm === null ? null : compareAtScan(input.lmp, input.crlMm, input.scanDate);

type Base = Omit<DatingResult, "basis">;

const prefersUs = (r: Base): boolean => Boolean(r.compare?.useUltrasound && r.us);

const fallback = (r: Base): Basis | null => {
  if (r.lmp) return "lmp";
  return r.us ? "us" : null;
};

const basisOf = (r: Base): Basis | null => (prefersUs(r) ? "us" : fallback(r));

const crlGa = (input: DatingInput): number | null => (input.crlMm === null ? null : gaDaysFromCrl(input.crlMm));

/** CRL хүчинтэй мужид боловч 45 мм-ээс бага. */
const belowPreferred = (input: DatingInput, ga: number | null): boolean =>
  ga !== null && Number(input.crlMm) < CRL_PREFERRED_MIN_MM;

/**
 * СТС ба/эсвэл CRL-ээр хугацаа. Хоёулаа байвал ACOG-ийн зөрүүний дүрмээр
 * аль нэгийг баримтална; ганцаараа бол тэрийгээ.
 */
export const chooseDating = (input: DatingInput): DatingResult => {
  const ga = crlGa(input);
  const base: Base = {
    lmp: datingFromLmp(input.lmp, input.today),
    us: usDating(input),
    usGaAtScan: roundOrNull(ga),
    compare: compareOf(input),
    crlBelowPreferred: belowPreferred(input, ga),
  };
  return { ...base, basis: basisOf(base) };
};

/** Баримтлах хугацаа (сонгогдсон бол). */
export const chosenDating = (r: DatingResult): { readonly basis: Basis; readonly dating: Dating } | null =>
  r.basis ? { basis: r.basis, dating: r[r.basis] as Dating } : null;
