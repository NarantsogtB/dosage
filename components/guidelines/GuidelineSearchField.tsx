"use client";

import { useId } from "react";
import { Search } from "lucide-react";
import ResultCard from "@/components/v4/ResultCard";

interface Props {
  readonly value: string;
  readonly onChange: (value: string) => void;
}

/** Хайлтын оролт: 56px, шошго харагдана. */
export default function GuidelineSearchField({ value, onChange }: Props) {
  const id = useId();
  return (
    <ResultCard icon={Search} title="Заавраас хайх" sub="Эм, өвчин, шинж тэмдэг, шалгуурын нэр">
      <label htmlFor={id} className="text-muted-foreground -mb-1 text-xs/[15px]">Хайх үг</label>
      <input
        id={id}
        type="search"
        autoComplete="off"
        spellCheck={false}
        enterKeyHint="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="жишээ: амоксициллин, CURB-65"
        className="bg-muted placeholder:text-muted-foreground min-h-14 w-full rounded-[18px] px-4 text-base outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
      />
    </ResultCard>
  );
}
