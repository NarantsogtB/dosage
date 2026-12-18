import { BookOpen } from "lucide-react";
import { GUIDELINES } from "@/lib/data/guidelines/catalog";
import type { Guideline } from "@/lib/domain/guideline";
import { orderLine } from "@/lib/guidelines/cite";
import ResultCard from "@/components/v4/ResultCard";
import { OrderLink } from "./GuidelineHitCard";

const Row = ({ guideline }: { readonly guideline: Guideline }) => (
  <li className="border-border flex flex-col gap-0.5 border-t pt-3 first:border-t-0 first:pt-0">
    <p className="text-[15px]/[20px] font-medium">{guideline.title}</p>
    <p className="text-muted-foreground num text-xs/[15px]">{orderLine(guideline)}</p>
    <OrderLink guideline={guideline} />
  </li>
);

/** Хайлтад орсон заавруудын жагсаалт — асуулт хоосон үед. */
export default function GuidelineCatalog() {
  return (
    <ResultCard icon={BookOpen} title="Хайлтад орсон заавар" sub={`${GUIDELINES.length} заавар · Эрүүл мэндийн сайдын тушаал`}>
      <ul className="flex flex-col gap-3">
        {GUIDELINES.map((g) => <Row key={g.id} guideline={g} />)}
      </ul>
    </ResultCard>
  );
}
