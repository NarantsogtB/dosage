"use client";

import ChoiceRow, { type Choice } from "@/components/v4/ChoiceRow";
import FieldRow from "@/components/v4/FieldRow";
import ResultCard from "@/components/v4/ResultCard";
import { Ruler } from "lucide-react";
import type { Sex } from "@/lib/domain/growth";
import type { BmiForm as Form } from "./bmi-form";

const SEXES: readonly Choice<Sex>[] = [
  { id: "male", label: "Эрэгтэй" },
  { id: "female", label: "Эмэгтэй" },
];

interface Props {
  readonly form: Form;
  readonly onChange: (form: Form) => void;
}

/** БЖИ-ийн оролт: жин, өндөр, нас (жил + сар), хүйс. */
export default function BmiForm({ form, onChange }: Props) {
  const set = (key: keyof Form) => (value: string) => onChange({ ...form, [key]: value });
  return (
    <ResultCard icon={Ruler} title="Хэмжилт" sub="2 хүртэл насанд хэвтээ урт, түүнээс хойш босоо өндөр">
      <FieldRow label="Жин" unit="кг" value={form.weight} onChange={set("weight")} />
      <FieldRow label="Өндөр / урт" unit="см" value={form.height} onChange={set("height")} />
      <div className="grid grid-cols-2 gap-2.5">
        <FieldRow label="Нас" unit="жил" value={form.years} onChange={set("years")} />
        <FieldRow label="Сар" value={form.months} onChange={set("months")} placeholder="0" />
      </div>
      <ChoiceRow label="Хүйс" choices={SEXES} value={form.sex} onChange={(sex) => onChange({ ...form, sex })} />
    </ResultCard>
  );
}
