"use client";

import { CalendarDays, ScanLine } from "lucide-react";
import FieldRow from "@/components/v4/FieldRow";
import ResultCard from "@/components/v4/ResultCard";

export interface PregnancyFormState {
  readonly lmp: string;
  readonly crl: string;
  readonly scanDate: string;
}

export const EMPTY_PREGNANCY_FORM: PregnancyFormState = { lmp: "", crl: "", scanDate: "" };

interface Props {
  readonly form: PregnancyFormState;
  readonly onChange: (form: PregnancyFormState) => void;
}

/** Оролт: СТС-ийн эхний өдөр; эхний 3 сарын ЭХО — CRL ба хэмжсэн өдөр. */
export default function PregnancyForm({ form, onChange }: Props) {
  const set = (key: keyof PregnancyFormState) => (value: string) => onChange({ ...form, [key]: value });
  return (
    <>
      <ResultCard icon={CalendarDays} title="Сүүлийн сарын тэмдэг" sub="Эхний өдөр">
        <FieldRow type="date" label="СТС" value={form.lmp} onChange={set("lmp")} />
      </ResultCard>
      <ResultCard icon={ScanLine} title="Эхний 3 сарын ЭХО" sub="Заавал биш — оройн-суудлын урт (CRL)">
        <FieldRow label="CRL" unit="мм" value={form.crl} onChange={set("crl")} />
        <FieldRow type="date" label="Хэмжсэн өдөр" value={form.scanDate} onChange={set("scanDate")} />
      </ResultCard>
    </>
  );
}
