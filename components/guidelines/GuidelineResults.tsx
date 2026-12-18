import type { GuidelineHit } from "@/lib/guidelines/search";
import NoteRow from "@/components/v4/NoteRow";
import NoticeBox from "@/components/v4/NoticeBox";
import GuidelineCatalog from "./GuidelineCatalog";
import GuidelineHitCard from "./GuidelineHitCard";

export type ResultsView = "loading" | "error" | "empty" | "none" | "hits";

interface Props {
  readonly view: ResultsView;
  readonly query: string;
  readonly hits: readonly GuidelineHit[];
}

const About = () => (
  <NoticeBox tone="plain" title="Хайлтын тухай">
    <p>Зөвхөн зааврын эх текстээс ишлэл гаргана, зөвлөгөө зохиохгүй. Эмчилгээний шийдвэрийг бүтэн заавартай тулгаж гаргана уу.</p>
    <p>Хуудасны дугаар нь бидэнд буй PDF-ийнх. moh.gov.mn-ийн файлд хуудас өөр байж болно.</p>
  </NoticeBox>
);

const Hits = ({ hits }: Pick<Props, "hits">) => (
  <ol className="flex flex-col gap-3" aria-label="Хайлтын үр дүн">
    {hits.map((hit) => (
      <li key={`${hit.passage.guidelineId}:${hit.passage.page}:${hit.passage.text.slice(0, 24)}`}>
        <GuidelineHitCard hit={hit} />
      </li>
    ))}
  </ol>
);

const VIEWS: Record<ResultsView, (props: Props) => React.ReactNode> = {
  loading: () => <NoteRow>Зааврын текстийг ачаалж байна…</NoteRow>,
  error: () => <NoteRow tone="warning">Зааврын текст ачаалагдсангүй. Интернэт холболтоо шалгаад хуудсаа дахин нээнэ үү.</NoteRow>,
  empty: () => <GuidelineCatalog />,
  none: ({ query }) => <NoteRow>«{query.trim()}» гэсэн үгтэй хэсэг олдсонгүй. Өөр үг, эсвэл эмийн олон улсын нэрээр хайж үзнэ үү.</NoteRow>,
  hits: ({ hits }) => <Hits hits={hits} />,
};

/** Хайлтын үр дүнгийн хэсэг: төлөв бүрд нэг харагдац + тайлбар. */
export default function GuidelineResults(props: Props) {
  return (
    <>
      {VIEWS[props.view](props)}
      <About />
    </>
  );
}
