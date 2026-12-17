import { ChevronDown } from "lucide-react";
import type { ScheduledVisit, VisitStatus } from "@/lib/calculators/gestation/antenatal";
import { dateText } from "./pregnancy-format";

const STATUS_TEXT: Record<VisitStatus, string> = { past: "Өнгөрсөн", next: "Дараагийн үзлэг", upcoming: "" };

const List = ({ title, items }: { readonly title: string; readonly items?: readonly string[] }) =>
  items && items.length > 0 ? (
    <div className="flex flex-col gap-1">
      <h3 className="text-foreground text-xs/[15px] font-semibold">{title}</h3>
      <ul className="list-disc space-y-0.5 pl-4">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  ) : null;

const Head = ({ item }: { readonly item: ScheduledVisit }) => (
  <summary className="flex min-h-11 cursor-pointer list-none items-center gap-3 py-2 group-data-[status=past]:opacity-60">
    <span className="num w-7 shrink-0 text-sm font-semibold">№{item.visit.n}</span>
    <span className="flex min-w-0 flex-1 flex-col">
      <span className="text-sm font-medium">
        {item.visit.weekLabel} 7/х{item.visit.obgyn ? " · эх барих эмэгтэйчүүдийн эмч" : ""}
      </span>
      <span className="text-muted-foreground text-xs/[15px]">
        <span className="num">{dateText(item.date)}</span>
        {STATUS_TEXT[item.status] ? ` · ${STATUS_TEXT[item.status]}` : ""}
      </span>
    </span>
    <ChevronDown aria-hidden className="text-muted-foreground size-4 shrink-0 transition-transform group-open:rotate-180" />
  </summary>
);

/** Нэг үзлэг: толгой (№, 7/х, огноо) + задлахад үзлэг, шинжилгээ. Өнгөрсөн үзлэгт зөвхөн толгой бүдэг. */
export default function AntenatalVisitRow({ item }: { readonly item: ScheduledVisit }) {
  const v = item.visit;
  return (
    <details open={item.status === "next"} data-status={item.status} className="group border-border border-t">
      <Head item={item} />
      <div className="text-muted-foreground flex flex-col gap-2 pb-3 pl-10 text-xs/[15px]">
        <List title="Үзлэг" items={v.exams} />
        <List title="Шинжилгээ" items={v.tests} />
        <List title="Заалтаар" items={v.byIndication} />
        <List title="11–14 7/х-ийн хэт авиан (ISUOG)" items={v.screening} />
        {v.note ? <p>{v.note}</p> : null}
      </div>
    </details>
  );
}
