import { Weight } from "lucide-react";
import type { BmiAssessment } from "@/lib/calculators/bmi/assess";
import { ADULT_BANDS } from "@/lib/data/growth/bmi-categories";
import NoteRow from "@/components/v4/NoteRow";
import ResultCard from "@/components/v4/ResultCard";
import SourceNotes from "@/components/v4/SourceNotes";
import ValueTile, { TileGrid } from "@/components/v4/ValueTile";
import { cn } from "@/lib/utils";
import { bmiText, percentileText, zText } from "./bmi-format";

type Child = Extract<BmiAssessment, { kind: "child" }>;
type Adult = Extract<BmiAssessment, { kind: "adult" }>;

const ChildCard = ({ result }: { readonly result: Child }) => (
  <ResultCard icon={Weight} title={result.labelMn} sub={result.reference}>
    <TileGrid>
      <ValueTile label="z-оноо (БЖИ-нас)" value={zText(result.z)} accent />
      <ValueTile label="Перцентиль" value={percentileText(result.percentile)} />
    </TileGrid>
    <NoteRow>Хүснэгтийн тухайн сарын мөрөөр (бүхэл сар), хүйсээр тооцсон.</NoteRow>
  </ResultCard>
);

const BAND_TEXT = (index: number): string => {
  const band = ADULT_BANDS[index];
  const upper = ADULT_BANDS[index - 1];
  if (!upper) return `≥ ${band.min}`;
  return band.min === 0 ? `< ${upper.min}` : `${band.min} – ${(upper.min - 0.1).toFixed(1)}`;
};

const BandList = ({ current }: { readonly current: string }) => (
  <ul className="flex flex-col gap-1">
    {[...ADULT_BANDS.keys()].reverse().map((i) => (
      <li
        key={ADULT_BANDS[i].labelMn}
        className={cn("flex justify-between rounded-xl px-3 py-1.5 text-xs/[15px]", ADULT_BANDS[i].labelMn === current ? "bg-muted font-semibold" : "text-muted-foreground")}
      >
        <span>{ADULT_BANDS[i].labelMn}</span>
        <span className="num">{BAND_TEXT(i)}</span>
      </li>
    ))}
  </ul>
);

const AdultCard = ({ result }: { readonly result: Adult }) => (
  <ResultCard icon={Weight} title={result.labelMn} sub="Насанд хүрэгч — ДЭМБ-ын ангилал">
    <BandList current={result.labelMn} />
  </ResultCard>
);

/** Үр дүн: хүүхэд бол z/перцентиль, насанд хүрэгч бол ангиллын жагсаалт. Эх сурвалжийн хамт. */
export default function BmiResult({ result }: { readonly result: BmiAssessment }) {
  return (
    <>
      {result.kind === "child" ? <ChildCard result={result} /> : <AdultCard result={result} />}
      <SourceNotes refs={result.sources}>
        <p>БЖИ = {bmiText(result.bmi)} кг/м² (жин ÷ өндөр²).</p>
      </SourceNotes>
    </>
  );
}
