"use client";

import { useId, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface Props {
  readonly label: ReactNode;
  readonly unit?: string;
  readonly value: string;
  readonly onChange: (value: string) => void;
  /** "date" — огноо сонгогч; бусад нь тоо. */
  readonly type?: "number" | "date";
  readonly placeholder?: string;
}

type Kind = "number" | "date";

const INPUT: Record<Kind, { readonly className: string; readonly type: string; readonly inputMode?: "decimal" }> = {
  number: { className: "num w-20 text-right text-xl/[26px] font-bold", type: "text", inputMode: "decimal" },
  date: { className: "num text-right text-base/[22px] font-semibold", type: "date" },
};

const Unit = ({ unit }: { readonly unit?: string }) =>
  unit ? <span className="text-muted-foreground text-sm/[18px] font-semibold">{unit}</span> : null;

/** Оролтын мөр (HeightInput-ийн хэлбэр): raised, r 18, шошго зүүн, утга баруун. */
export default function FieldRow({ label, unit, value, onChange, type, placeholder }: Props) {
  const id = useId();
  const kind = INPUT[type ?? "number"];
  return (
    <div className="bg-muted flex min-h-12 items-center gap-2 rounded-[18px] px-4 py-2 focus-within:ring-[3px] focus-within:ring-ring/50">
      <label htmlFor={id} className="text-muted-foreground flex-1 text-xs/[15px]">{label}</label>
      <input
        id={id}
        type={kind.type}
        inputMode={kind.inputMode}
        autoComplete="off"
        placeholder={placeholder ?? "—"}
        value={value}
        onChange={(event) => onChange(event.target.value.trim())}
        className={cn("min-w-0 bg-transparent outline-none placeholder:text-muted-foreground", kind.className)}
      />
      <Unit unit={unit} />
    </div>
  );
}
