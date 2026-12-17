"use client";

import type { Drug } from "@/lib/domain/drug";
import type { Patient } from "@/lib/domain/patient";
import {
  hasIndicationChoice,
  listIndications,
} from "@/lib/engine/rule/list-indications";
import { Check } from "lucide-react";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

interface Props {
  readonly drug: Drug;
  readonly patient: Patient;
  readonly selected?: string;
  readonly onSelect: (drugId: string, code?: string) => void;
}

/** Ерөнхий заалт кодгүй — toggle-ийн утга хоосон байж болохгүй. */
const GENERAL = "general";

const ITEM =
  "group data-[state=on]:bg-tile data-[state=on]:text-tile-foreground data-[state=on]:font-semibold data-[state=on]:shadow-sm h-auto min-h-11 min-w-[40%] flex-1 basis-0 gap-1.5 rounded-full! px-3 py-2 text-center whitespace-normal";

/**
 * Хэрэглэх заалт — segmented (Figma 123:100). Шилэн толгойд тунгийн ДЭЭР байрлана:
 * эхлээд заалт, дараа нь тэр заалтын тун. Сонгосон нь өнгө + ✓ + тод үсгээр ялгарна
 * (өнгө дангаараа утга илэрхийлэхгүй).
 *
 * Зөвхөн ӨВЧТӨНД ТОХИРОХ заалтуудыг харуулна. Жишээ нь ДЭМБ-ын 2024 оны
 * уушгины хатгааны дүрэм 2–59 сартайд хамаарах тул нярайд харагдахгүй.
 * Сонгосныг дахин дарахад юу ч болохгүй (заавал нэг заалт идэвхтэй).
 */
export default function IndicationPicker(props: Props) {
  const { drug, patient, selected, onSelect } = props;
  if (!hasIndicationChoice(drug, patient)) return null;

  return (
    <div className="mt-3 space-y-1.5 print:hidden">
      <p className="text-muted-foreground text-xs">Заалт сонгох — доорх тун үүнээс хамаарна</p>
      <ToggleGroup
        type="single"
        value={selected ?? GENERAL}
        aria-label="Хэрэглэх заалт"
        className="bg-muted w-full flex-wrap rounded-3xl p-1"
        onValueChange={(next) => next && onSelect(drug.id, next === GENERAL ? undefined : next)}
      >
        {listIndications(drug, patient).map((option) => (
          <ToggleGroupItem key={option.code ?? GENERAL} value={option.code ?? GENERAL} className={ITEM}>
            <Check aria-hidden className="hidden size-4 shrink-0 group-data-[state=on]:inline" />
            {option.labelMn}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </div>
  );
}
