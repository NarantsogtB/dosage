"use client";

import { TriangleAlert } from "lucide-react";
import type { Drug } from "@/lib/domain/drug";
import type { Indication } from "@/lib/domain/indication";
import { searchRowDescription } from "@/lib/search/drug-row-summary";
import DrugRowIcon from "./DrugRowIcon";
import { CommandItem } from "@/components/ui/command";
import {
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item";
import EvidenceDot from "@/components/dosage/EvidenceDot";
import DrugListItemIcon from "./DrugListItemIcon";
import { rowClass, rowTitleClass } from "./drug-row-style";

interface Props {
  readonly drug: Drug;
  readonly selected: boolean;
  /** Өвчнөөр хайхад таарсан заалт — сонгоход урьдчилан сонгогдоно. */
  readonly matched?: Indication;
  readonly onToggle: (id: string, indicationCode?: string) => void;
}

/**
 * Жагсаалтын нэг мөр. Дарах эсвэл Enter дарахад сонголт солигдоно.
 *
 * `cmdk`-ийн `CommandItem` тул хайлтын талбараас салалгүй ↑ ↓ Enter-ээр
 * ажиллана. Өнгөний хоёр сувгийн тухай `drug-row-style.ts`-ыг үз.
 *
 * Кирилл нэр эхэнд, латин нь бүдэг (2026-12-18): бусад бүх дэлгэц кириллээр
 * нэрлэдэг тул жагсаалт л латинаар байсан нь нэг эмийг хоёр мэт харуулдаг байв.
 * Тайлбар мөр нь ЗААЛТ + мг/кг (`drugRowSummary`).
 *
 * Өвчнөөр хайж олдсон бол тайлбарт ТААРСАН заалтыг харуулна (Шат 4).
 */
export default function DrugListItem({ drug, selected, matched, onToggle }: Props) {
  const summary = searchRowDescription(drug, matched);
  return (
    <CommandItem
      value={drug.id}
      keywords={[drug.inn, drug.innMn]}
      onSelect={() => onToggle(drug.id, matched?.code)}
      aria-checked={selected}
      className={rowClass(selected)}
    >
      <ItemMedia className="self-center">
        <DrugRowIcon selected={selected} />
      </ItemMedia>
      <ItemContent className="min-w-0 gap-0">
        <ItemTitle className={rowTitleClass(selected)}>
          {drug.innMn} <span className="text-muted-foreground truncate text-[13px] font-normal">{drug.inn}</span>
        </ItemTitle>
        <ItemDescription className="block truncate text-[13px] leading-5">
          {summary}
        </ItemDescription>
      </ItemContent>
      <ItemActions className="gap-2">
        <EvidenceDot drug={drug} />
        <DrugListItemIcon
          show={drug.warnings.length > 0}
          icon={TriangleAlert}
          className="text-warning"
          label={`${drug.inn}: анхааруулгатай`}
        />
      </ItemActions>
      <span className="sr-only">{selected ? "сонгосон" : "сонгоогүй"}</span>
    </CommandItem>
  );
}
