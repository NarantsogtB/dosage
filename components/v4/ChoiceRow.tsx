"use client";

import { cn } from "@/lib/utils";

export interface Choice<T extends string> {
  readonly id: T;
  readonly label: string;
}

interface Props<T extends string> {
  readonly label: string;
  readonly choices: readonly Choice<T>[];
  readonly value: T | null;
  readonly onChange: (value: T) => void;
}

/** Сонголтын мөр (SectionTabs-ийн хэлбэр): шошго + r-full товчнууд, идэвхтэй нь карт өнгөтэй. */
export default function ChoiceRow<T extends string>({ label, choices, value, onChange }: Props<T>) {
  return (
    <div role="radiogroup" aria-label={label} className="bg-muted flex items-center gap-2 rounded-[18px] py-1.5 pr-1.5 pl-4">
      <span className="text-muted-foreground flex-1 text-xs/[15px]">{label}</span>
      {choices.map((choice) => (
        <button
          key={choice.id}
          type="button"
          role="radio"
          aria-checked={value === choice.id}
          onClick={() => onChange(choice.id)}
          className={cn(
            "min-h-10 rounded-full px-4 text-sm/[18px] font-semibold outline-none focus-visible:ring-[3px] focus-visible:ring-ring",
            value === choice.id ? "bg-card text-foreground shadow-sm" : "text-muted-foreground",
          )}
        >
          {choice.label}
        </button>
      ))}
    </div>
  );
}
