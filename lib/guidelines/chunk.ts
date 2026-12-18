import type { GuidelinePassage, GuidelineText } from "../domain/guideline";

/** Хэсгийн зорилтот урт (тэмдэгт). Карт дээр нэг дор уншигдах хэмжээ. */
const TARGET = 700;

const paragraphs = (text: string): readonly string[] =>
  text.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);

/** Догол мөрүүдийг TARGET хүртэл нийлүүлнэ; урт догол мөрийг таслахгүй. */
const pack = (parts: readonly string[]): readonly string[] =>
  parts.reduce<string[]>((acc, part) => {
    const last = acc.at(-1);
    if (last !== undefined && last.length + part.length < TARGET) {
      acc[acc.length - 1] = `${last}\n\n${part}`;
      return acc;
    }
    acc.push(part);
    return acc;
  }, []);

/** Нэг удирдамжийн хуудас бүрийг хайлтын хэсгүүдэд хуваана. */
export const chunkGuideline = (doc: GuidelineText): readonly GuidelinePassage[] =>
  doc.pages.flatMap((page) =>
    pack(paragraphs(page.text)).map((text) => ({
      guidelineId: doc.id,
      page: page.page,
      ocr: page.ocr,
      text,
    })),
  );
