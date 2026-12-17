import { ExternalLink } from "lucide-react";
import type { Guideline } from "@/lib/domain/guideline";
import type { GuidelineHit } from "@/lib/guidelines/search";
import type { SnippetPart } from "@/lib/guidelines/snippet";
import { citation } from "@/lib/guidelines/cite";
import NoteRow from "@/components/v4/NoteRow";
import DoseLinks from "./DoseLinks";

const Part = ({ part }: { readonly part: SnippetPart }) =>
  part.hit ? <mark className="bg-warning-muted text-foreground rounded-sm font-semibold">{part.text}</mark> : <>{part.text}</>;

const OcrNote = ({ ocr }: { readonly ocr: boolean }) =>
  ocr ? <NoteRow tone="warning">Скан хуудаснаас уншсан текст. Тоо, тунг эх хуудастай тулгаж шалгана уу.</NoteRow> : null;

/** Тушаалын PDF руу — шинэ цонхонд. */
export const OrderLink = ({ guideline }: { readonly guideline: Guideline }) => (
  <a
    href={guideline.url}
    target="_blank"
    rel="noopener noreferrer"
    className="text-primary inline-flex min-h-11 items-center gap-1.5 self-start text-sm font-medium underline-offset-4 hover:underline"
  >
    Тушаалын PDF (moh.gov.mn)
    <ExternalLink aria-hidden className="size-4" />
  </a>
);

/** Нэг таарсан хэсэг: заавар, тушаал · хуудас, тодруулсан ишлэл. */
export default function GuidelineHitCard({ hit }: { readonly hit: GuidelineHit }) {
  const { guideline, passage } = hit;
  return (
    <article className="bg-card flex flex-col gap-2 rounded-3xl px-[18px] pt-4 pb-2">
      <p className="text-muted-foreground num text-xs/[15px]">{citation(guideline, passage.page)}</p>
      <h3 className="text-[15px]/[20px] font-semibold">{guideline.title}</h3>
      <p className="text-sm/[21px] break-words">
        {hit.snippet.map((part, i) => <Part key={i} part={part} />)}
      </p>
      <OcrNote ocr={passage.ocr} />
      <DoseLinks text={passage.text} />
      <OrderLink guideline={guideline} />
    </article>
  );
}
