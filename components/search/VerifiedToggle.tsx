"use client";

import { ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Props {
  readonly active: boolean;
  readonly count: number;
  readonly onToggle: () => void;
}

/** Зөвхөн эх сурвалжтай эмийг харуулах шүүлтүүр. «Баталгаажсан» гэвэл эмч хянасан гэж ойлгогдоно. */
export default function VerifiedToggle({ active, count, onToggle }: Props) {
  return (
    <Button
      type="button"
      size="pill"
      variant={active ? "default" : "secondary"}
      aria-pressed={active}
      onClick={onToggle}
      title="Дор хаяж нэг эх сурвалжтай эм"
    >
      <ShieldCheck />
      Эх сурвалжтай · {count}
    </Button>
  );
}
