import Link from "next/link";
import { Calculator } from "lucide-react";
import { DRUGS } from "@/lib/data/drugs";
import { drugPath } from "@/lib/drug-page/drug-page-meta";
import { drugKeysOf, drugsInText } from "@/lib/guidelines/drug-links";

const KEYS = drugKeysOf(DRUGS);

/**
 * Хэсэгт нэр нь гарсан эмийн хүүхдийн тунгийн тооцоолуур руу холбоос.
 * Заавар насанд хүрэгчдийнх тул «хүүхдийн» гэж тодорхой бичнэ.
 */
export default function DoseLinks({ text }: { readonly text: string }) {
  const drugs = drugsInText(text, KEYS);
  if (drugs.length === 0) return null;
  return (
    <div className="flex flex-col gap-1.5">
      <p className="text-muted-foreground text-xs/[15px]">Хүүхдийн тунгийн тооцоолуур</p>
      <ul className="flex flex-wrap gap-2">
        {drugs.map((drug) => (
          <li key={drug.id}>
            <Link
              href={drugPath(drug)}
              className="bg-muted text-foreground hover:bg-accent focus-visible:ring-ring inline-flex focus-visible:ring-2 focus-visible:outline-none min-h-11 items-center gap-1.5 rounded-full px-3 text-sm font-medium"
            >
              <Calculator aria-hidden className="text-primary size-4" />
              {drug.innMn}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
