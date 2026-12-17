import { Baby } from "lucide-react";
import { chosenDating, type Basis, type DatingResult } from "@/lib/calculators/gestation/choose";
import type { Dating } from "@/lib/calculators/gestation/dating";
import { DATING_SOURCES } from "@/lib/data/gestation/dating";
import NoteRow from "@/components/v4/NoteRow";
import ResultCard from "@/components/v4/ResultCard";
import SourceNotes from "@/components/v4/SourceNotes";
import ValueTile, { TileGrid } from "@/components/v4/ValueTile";
import AntenatalSchedule from "./AntenatalSchedule";
import { dateText, gaText } from "./pregnancy-format";

const TITLE: Record<Basis, string> = { lmp: "Сүүлийн сарын тэмдгээр", us: "ЭХО (CRL)-гоор" };

const DatingCard = ({ basis, dating, chosen, children }: { readonly basis: Basis; readonly dating: Dating; readonly chosen: boolean; readonly children?: React.ReactNode }) => (
  <ResultCard icon={Baby} title={TITLE[basis]} sub={chosen ? "Баримтлах хугацаа" : undefined}>
    <TileGrid>
      <ValueTile label="Өнөөдөр" value={gaText(dating.gaDays)} accent={chosen} />
      <ValueTile label="Төрөх хугацаа" value={dateText(dating.edd)} />
    </TileGrid>
    {children}
  </ResultCard>
);

const VERDICT = {
  us: { tone: "warning", text: "ЭХО-гийн хугацааг баримтална" },
  lmp: { tone: "info", text: "СТС-ийн хугацаа хэвээр" },
} as const;

const CompareNote = ({ result }: { readonly result: DatingResult }) => {
  const c = result.compare;
  if (!c) return null;
  const v = VERDICT[c.useUltrasound ? "us" : "lmp"];
  return <NoteRow tone={v.tone}>Хэмжсэн өдөр зөрүү {c.diffDays} хоног (босго {c.maxDiffDays}) — {v.text}.</NoteRow>;
};

const UsNotes = ({ result }: { readonly result: DatingResult }) => (
  <>
    {result.usGaAtScan === null ? null : <NoteRow>Хэмжсэн өдөр: {gaText(result.usGaAtScan)}.</NoteRow>}
    {result.crlBelowPreferred ? <NoteRow tone="warning">CRL 45–84 мм үед хугацаа хамгийн найдвартай.</NoteRow> : null}
    <CompareNote result={result} />
  </>
);

const SOURCES = [DATING_SOURCES.lmp, DATING_SOURCES.crl, DATING_SOURCES.redating, DATING_SOURCES.crlRange];

const Schedule = ({ result }: { readonly result: DatingResult }) => {
  const chosen = chosenDating(result);
  return chosen ? <AntenatalSchedule dating={chosen.dating} /> : null;
};

/** Үр дүнгийн картууд: СТС ба ЭХО тус тусдаа, баримтлах нь тодорсон. */
export default function PregnancyResult({ result }: { readonly result: DatingResult }) {
  return (
    <>
      {result.us ? <DatingCard basis="us" dating={result.us} chosen={result.basis === "us"}><UsNotes result={result} /></DatingCard> : null}
      {result.lmp ? <DatingCard basis="lmp" dating={result.lmp} chosen={result.basis === "lmp"} /> : null}
      <SourceNotes refs={SOURCES}>
        <p>IVF-ээр жирэмсэлсэн бол энэ тооцоо хамаарахгүй. CRL 84 мм-ээс их бол бусад хэмжээсээр тогтооно.</p>
      </SourceNotes>
      <Schedule result={result} />
    </>
  );
}
