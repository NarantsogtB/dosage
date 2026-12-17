"use client";

import { useId } from "react";

interface Props {
  readonly value: string;
  readonly onChange: (value: string) => void;
}

/**
 * Осол болсноос хойш өнгөрсөн цаг — Parkland/Гальвестоны эхний 8 цагийг ОСОЛ БОЛСОН
 * цагаас тоолно (EMSB 2024 х.55). Хоосон бол 0 гэж үзэж, тэрийгээ доор бичнэ.
 * Figma-д оролт зураагүй — HeightInput-тэй ижил хэлбэр (HANDOFF §7).
 */
export default function ElapsedInput({ value, onChange }: Props) {
  const id = useId();
  const empty = value === "";
  return (
    <div className="bg-card flex flex-col gap-1.5 rounded-3xl px-[18px] py-3.5">
      <div className="flex items-center gap-2">
        <label htmlFor={id} className="flex-1 text-sm/[18px] font-semibold">
          Осол болсноос хойш
        </label>
        <input
          id={id}
          inputMode="decimal"
          autoComplete="off"
          placeholder="0"
          value={value}
          onChange={(event) => onChange(event.target.value.trim().replace(",", "."))}
          className="num bg-muted focus-visible:ring-ring/50 w-20 rounded-[14px] px-3 py-1.5 text-right text-xl/[26px] font-bold outline-none placeholder:text-muted-foreground focus-visible:ring-[3px]"
        />
        <span className="text-muted-foreground text-sm/[18px] font-semibold">цаг</span>
      </div>
      <p className="text-muted-foreground text-xs/[15px]">
        {empty ? "Оруулаагүй бол осол дөнгөж болсон гэж тооцно. " : ""}Эхний 8 цагийг эмнэлэгт ирсэн биш, осол болсон цагаас тоолно.
      </p>
    </div>
  );
}
