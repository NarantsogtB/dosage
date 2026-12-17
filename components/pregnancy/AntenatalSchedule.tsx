import { CalendarCheck } from "lucide-react";
import { antenatalSchedule } from "@/lib/calculators/gestation/antenatal";
import type { Dating } from "@/lib/calculators/gestation/dating";
import { ADMIT_AT_WEEK, ANTENATAL_SOURCES, LATE_BOOKING_NOTE, SCAN_SOURCES } from "@/lib/data/gestation/antenatal";
import NoteRow from "@/components/v4/NoteRow";
import ResultCard from "@/components/v4/ResultCard";
import SourceNotes from "@/components/v4/SourceNotes";
import AntenatalVisitRow from "./AntenatalVisitRow";

const SOURCES = [ANTENATAL_SOURCES.schedule, ANTENATAL_SOURCES.obgyn, ANTENATAL_SOURCES.notes, ...Object.values(SCAN_SOURCES)];

/** Хэвийн жирэмсний хяналтын 8 үзлэг — баримтлах хугацаагаар огноо тооцно. */
export default function AntenatalSchedule({ dating }: { readonly dating: Dating }) {
  const schedule = antenatalSchedule(dating.gaDays, dating.edd);
  if (!schedule) return null;
  return (
    <>
      <ResultCard icon={CalendarCheck} title="Жирэмсний хяналтын хуваарь" sub="Хэвийн жирэмсэн · 8 үзлэг">
        {schedule.admitNow ? (
          <NoteRow tone="warning">{ADMIT_AT_WEEK} 7/х хүрсэн — эмнэлэгт хэвтүүлж, төрүүлэх арга хэмжээ авна.</NoteRow>
        ) : null}
        <div className="border-border border-b">
          {schedule.visits.map((item) => (
            <AntenatalVisitRow key={item.visit.n} item={item} />
          ))}
        </div>
        <NoteRow>{LATE_BOOKING_NOTE}</NoteRow>
      </ResultCard>
      <SourceNotes refs={SOURCES} />
    </>
  );
}
