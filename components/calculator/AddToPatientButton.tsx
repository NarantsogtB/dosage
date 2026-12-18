"use client";

import { Check, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface Props {
  /** undefined — аль хэдийн нэмсэн. */
  readonly onAdd?: () => void;
  readonly className?: string;
}

/** Эмийн хуудас: үзэж буй эмийг өвчтөний жагсаалтад нэмэх ИЛ үйлдэл. */
export default function AddToPatientButton({ onAdd, className }: Props) {
  if (!onAdd) {
    return (
      <p className={cn("text-muted-foreground flex min-h-11 items-center justify-center gap-2 text-sm", className)}>
        <Check aria-hidden className="text-primary size-4" /> Энэ өвчтөнд нэмсэн
      </p>
    );
  }
  return (
    <Button type="button" size="lg" className={cn("bg-tile text-tile-foreground hover:bg-tile/90 rounded-full", className)} onClick={onAdd}>
      <Plus aria-hidden /> Өвчтөнд нэмэх
    </Button>
  );
}
