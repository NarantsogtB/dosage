/** ЭМЯ-ны эмнэлзүйн заавар (удирдамж): Эрүүл мэндийн сайдын тушаалын хавсралт. */
export interface Guideline {
  readonly id: string;
  readonly title: string;
  /** Батласан тушаалын дугаар, жишээ «А/692». */
  readonly order: string;
  /** Тушаалын огноо, ISO (YYYY-MM-DD). */
  readonly date: string;
  /** Тушаалд олон заавар байвал аль хавсралт. */
  readonly annex?: string;
  /** moh.gov.mn-ийн «Сайдын тушаал» архив дахь тушаалын PDF. */
  readonly url: string;
}

/** Удирдамжийн нэг хуудасны текст (PDF-ийн хуудасны дугаараар). */
export interface GuidelinePage {
  readonly page: number;
  /** Скан хуудсыг зургаас уншсан бол true: тоог эх хуудастай тулгана. */
  readonly ocr: boolean;
  readonly text: string;
}

/** `public/guideline-text/<id>.json`-ийн бүтэц. */
export interface GuidelineText {
  readonly id: string;
  readonly pages: readonly GuidelinePage[];
}

/** Хайлтын нэгж: нэг хуудасны нэг хэсэг. */
export interface GuidelinePassage {
  readonly guidelineId: string;
  readonly page: number;
  readonly ocr: boolean;
  readonly text: string;
}
