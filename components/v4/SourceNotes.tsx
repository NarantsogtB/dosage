import type { SourceRef } from "@/lib/domain/source";
import { SOURCES } from "@/lib/data/sources/registry";
import NoticeBox from "./NoticeBox";

const titleOf = (ref: SourceRef): string => {
  const src = SOURCES[ref.sourceId];
  return src ? `${src.publisher} (${src.year})` : ref.sourceId;
};

/** Тооцооллын эх сурвалж: хэвлэгч (он) · байршил. Давхардсан мөрийг нэг удаа. */
export default function SourceNotes({ refs, children }: { readonly refs: readonly SourceRef[]; readonly children?: React.ReactNode }) {
  return (
    <NoticeBox tone="plain" title="Эх сурвалж">
      <ul className="space-y-1">
        {refs.map((ref) => (
          <li key={`${ref.sourceId}:${ref.locator}`}>
            <span className="text-foreground font-medium">{titleOf(ref)}</span> · {ref.locator}
          </li>
        ))}
      </ul>
      {children}
    </NoticeBox>
  );
}
