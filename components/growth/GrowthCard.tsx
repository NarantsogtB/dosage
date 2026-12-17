import { ChartSpline } from "lucide-react";
import type { GrowthAssessment } from "@/lib/calculators/bmi/growth";
import type { WeightForAgeResult } from "@/lib/calculators/bmi/weight-for-age";
import NoteRow from "@/components/v4/NoteRow";
import ResultCard from "@/components/v4/ResultCard";
import ValueTile, { TileGrid } from "@/components/v4/ValueTile";
import { percentileText, zText } from "@/components/bmi/bmi-format";
import GrowthChart from "./GrowthChart";

const MONTHS_PER_YEAR = 12;
const INDICATOR_MN = { weight: "Жин-нас", bmi: "БЖИ-нас" } as const;
const BMI_REFERENCE = "ДЭМБ-ын 5–19 насны өсөлтийн лавлах (2007)";

/** «0–24 сар», «2–5 нас», «5–10 нас», «5–19 нас». */
export const spanText = ({ from, to }: { readonly from: number; readonly to: number }): string =>
  from === 0 ? `0–${to} сар` : `${Math.floor(from / MONTHS_PER_YEAR)}–${Math.floor(to / MONTHS_PER_YEAR)} нас`;

type Weight = { readonly weight: WeightForAgeResult | null };

const Tiles = ({ weight }: { readonly weight: WeightForAgeResult }) => (
  <TileGrid>
    <ValueTile label="z-оноо (жин-нас)" value={zText(weight.z)} accent />
    <ValueTile label="Перцентиль" value={percentileText(weight.percentile)} />
  </TileGrid>
);

const WeightTiles = ({ weight }: Weight) => (weight ? <Tiles weight={weight} /> : null);

const Note = ({ weight }: { readonly weight: WeightForAgeResult }) => {
  if (weight.useBmi) return <NoteRow>z +1-ээс дээш үед ДЭМБ жин-насаар биш, БЖИ-насаар дүгнэхийг зөвлөнө.</NoteRow>;
  if (weight.classified) return null;
  return <NoteRow>5–10 насны жин-насанд ДЭМБ ангиллын босго тогтоогоогүй тул зөвхөн z, перцентиль харуулав.</NoteRow>;
};

const WeightNote = ({ weight }: Weight) => (weight ? <Note weight={weight} /> : null);

const referenceOf = ({ weight }: Weight): string => (weight ? weight.reference : BMI_REFERENCE);

const titleOf = (growth: GrowthAssessment): string =>
  growth.weight?.labelMn ?? `${INDICATOR_MN[growth.chart.indicator]}, ${spanText(growth.chart)}`;

/** ДЭМБ-ын өсөлтийн график: насаар цонх сонгоно, −3…+3 z муруй, хүүхдийн цэг. */
export default function GrowthCard({ growth }: { readonly growth: GrowthAssessment }) {
  const { chart, weight } = growth;
  const name = `${INDICATOR_MN[chart.indicator]}, ${spanText(chart)}`;
  return (
    <ResultCard icon={ChartSpline} title={titleOf(growth)} sub={referenceOf(growth)}>
      <WeightTiles weight={weight} />
      <figure className="flex flex-col gap-1.5">
        <GrowthChart chart={chart} label={`ДЭМБ-ын ${name} график, −3…+3 z муруй, хүүхдийн цэгтэй`} />
        <figcaption className="text-muted-foreground text-xs/[15px]">
          {name} · муруй: ДЭМБ-ын −3…+3 z · цэг: энэ хүүхэд
        </figcaption>
      </figure>
      <WeightNote weight={weight} />
    </ResultCard>
  );
}
