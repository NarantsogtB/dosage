import type { Source } from "../../domain/source";

/**
 * Эх сурвалжийн бүртгэл. Дэлгэрэнгүйг docs/SOURCES.md-ээс үзнэ үү.
 * Энэ бол ӨГӨГДӨЛ — логик бичихгүй.
 */
export const SOURCES: Record<string, Source> = {
  // ── ҮНДСЭН СУУРЬ: 2022–2025, бүгд үнэ төлбөргүй ──────────────────────────

  "who-aware-2022": {
    id: "who-aware-2022",
    citation:
      "World Health Organization. The WHO AWaRe (Access, Watch, Reserve) " +
      "antibiotic book. Geneva: WHO; 2022.",
    publisher: "World Health Organization",
    edition: "1st edition (шинэчлэгдэж байна)",
    year: 2022,
    url: "https://www.who.int/publications/i/item/9789240062382",
    tier: "open",
    reuse: { kind: "cc-by-nc-sa-3.0-igo" },
    lastVerified: "2026-08-17",
    relevanceMn:
      "★ АНТИБИОТИКИЙН ҮНДСЭН ЭХ СУРВАЛЖ. Хүүхэд, насанд хүрэгчдийн 30+ " +
      "түгээмэл халдварт эмийн сонголт, ТУН, хэрэглэх зам, ҮРГЭЛЖЛЭХ ХУГАЦААГ " +
      "нэг дор өгнө. Firstline-тай хамтарсан үнэгүй веб/мобайл апптай. " +
      "Antimicrobial stewardship (AWaRe ангилал) нь Монголын эмнэлэгт " +
      "чухал ач холбогдолтой.",
  },

  "who-pneumonia-diarrhoea-2024": {
    id: "who-pneumonia-diarrhoea-2024",
    citation:
      "World Health Organization. Guideline on management of pneumonia and " +
      "diarrhoea in children up to 10 years of age. Geneva: WHO; 2024.",
    publisher: "World Health Organization",
    edition: "2024",
    year: 2024,
    url: "https://www.ncbi.nlm.nih.gov/books/NBK611560/",
    tier: "open",
    reuse: { kind: "cc-by-nc-sa-3.0-igo" },
    lastVerified: "2026-08-17",
    relevanceMn:
      "★ Уушгины хатгаа, суулгалт — хүүхдийн эндэгдлийн 23%. " +
      "ЧУХАЛ ӨӨРЧЛӨЛТ: amoxicillin ≥40 мг/кг НЭГ УДААГИЙН ТУН, өдөрт 2 удаа " +
      "(=80 мг/кг/өдөр), 5 хоног. 2013 оны Pocket Book-ийн 40–50 мг/кг/өдөр-өөс " +
      "ялгаатай бөгөөд ДАВТАМЖ нь ч өөр (bd vs tid). " +
      "drugs.ts дахь Amoxicillin-ийн frequency: 'tid' — ЭНЭ ЗААВРААР ШАЛГАХ.",
  },

  "who-sbi-infants-2024": {
    id: "who-sbi-infants-2024",
    citation:
      "World Health Organization. WHO recommendations for management of " +
      "serious bacterial infections in infants aged 0–59 days. Geneva: WHO; 2024.",
    publisher: "World Health Organization",
    edition: "2024 (2024-12-08)",
    year: 2024,
    url: "https://www.who.int/publications/i/item/9789240102903",
    tier: "open",
    reuse: { kind: "cc-by-nc-sa-3.0-igo" },
    lastVerified: "2026-08-17",
    relevanceMn:
      "★ НЯРАЙН ХЭСГИЙН ҮНДСЭН ЭХ СУРВАЛЖ. 0–59 хоногтой нярайн сепсис, " +
      "менингит, уушгины хатгаа. 11 зөвлөмж (4 шинэ, 7 шинэчилсэн). " +
      "Эмнэлэг болон эмнэлгийн бус нөхцөлд тус тусад нь — Монголын сумын " +
      "эмнэлэгт яг тохирно. drugs.ts-д minAgeMo: 0 гэсэн эмүүдийг энэ " +
      "зааврын дагуу дахин шалгах.",
  },

  "who-tb-module5-2022": {
    id: "who-tb-module5-2022",
    citation:
      "World Health Organization. WHO consolidated guidelines on tuberculosis: " +
      "module 5: management of tuberculosis in children and adolescents. " +
      "Geneva: WHO; 2022.",
    publisher: "World Health Organization",
    edition: "2022 (ISBN 9789240046764)",
    year: 2022,
    url: "https://iris.who.int/handle/10665/352522",
    tier: "open",
    reuse: { kind: "cc-by-nc-sa-3.0-igo" },
    lastVerified: "2026-10-30",
    relevanceMn:
      "★ Хүүхдийн сүрьеэгийн эмийн тунгийн ДЭМБ-ын одоогийн заавар. " +
      "Хавсралтад өмнөх зөвлөмжүүдийг (изониазид, рифампицины мг/кг, дээд " +
      "тун) үгчлэн хадгалсан.",
  },

  "who-emlc-2025": {
    id: "who-emlc-2025",
    citation:
      "World Health Organization. WHO Model List of Essential Medicines for " +
      "Children, 10th list. Geneva: WHO; 2025.",
    publisher: "World Health Organization",
    edition: "10th list",
    year: 2025,
    url: "https://www.who.int/groups/expert-committee-on-selection-and-use-of-essential-medicines/essential-medicines-lists",
    tier: "open",
    reuse: { kind: "cc-by-nc-sa-3.0-igo" },
    lastVerified: "2026-08-17",
    relevanceMn:
      "2025 оны 9 сард шинэчлэгдсэн, хүүхдэд зориулсан 374 эм. " +
      "ТУНГИЙН эх сурвалж биш — харин 'дараагийн 50 эм юу байх вэ?' гэсэн " +
      "асуултын хариулт. Мөн хүүхдэд тохирох ФОРМУЛЯЦИЙГ (хөвмөл, дисперс " +
      "шахмал) заасан байдаг.",
  },

  "mn-burns-2015": {
    id: "mn-burns-2015",
    citation:
      "Түлэгдэлт. Хүүхдийг түлэгдэлтээс урьдчилан сэргийлэх хөтөлбөр. " +
      "Орч. Б.Цэцэгсайхан (АУ-ны доктор), С.Төгсдэлгэр (НЭМ-ийн магистр). " +
      "Хянасан: Э.Галбадрах (ГССҮТ, Түлэнхийн нөхөн сэргээх заслын тасгийн " +
      "эрхлэгч), Ж.Олзвой (Хүний гавъяат эмч, клиникийн профессор), " +
      "Л.Наранбат (АШУҮИС). Улаанбаатар: Эрүүл Үрс Гэрэлт Ирээдүй ТББ; 2015.",
    publisher: "Эрүүл Үрс Гэрэлт Ирээдүй ТББ (saveinfants.mn)",
    edition: "2015",
    year: 2015,
    url: "https://www.saveinfants.mn/wp-content/uploads/2016/04/tulegdelt_saveinfants.mn_.pdf",
    tier: "cite-only",
    reuse: {
      kind: "cite-only",
      note:
        "«Ашиг олох зорилгоор худалдахыг хориглоно» гэсэн заалттай — " +
        "арилжааны бус хэрэглээнд тохирно. Хүснэгт, өгүүлбэрийг бүтнээр " +
        "хуулахгүй; утгыг гаргаж авч ишлэнэ.",
    },
    lastVerified: "2026-08-18",
    relevanceMn:
      "★ МОНГОЛ ХЭЛ ДЭЭРХ ТҮЛЭГДЭЛТИЙН ЦОРЫН ГАНЦ БҮРЭН ЭХ СУРВАЛЖ. " +
      "Эх материал: Handbook of Burns Vol.1 (Jeschke et al.), Total Burn " +
      "Care (Herndon), Emergency Management of Severe Burns (ANZBA, 17 дахь " +
      "хэвлэл 2013/2014), Түлэгдэлт хөлдөлт (Ж.Олзвой 2006). " +
      "Монголын түлэнхийн салбарын тэргүүлэх мэргэжилтнүүд хянасан тул " +
      "олон улсын эх сурвалжийг Монголын практикт буулгасан гүүр болно. " +
      "⚠️ 2015 он — 2020+ шаардлагыг ганцаараа хангахгүй, шинэ эх сурвалжтай " +
      "хосолж ишлэгдэнэ. " +
      "⚠️ ЭМЯ-аар батлагдаагүй, ТББ-ын хэвлэл тул A_mn_approved БИШ.",
  },

  "mn-imci-chartbook-2019": {
    id: "mn-imci-chartbook-2019",
    citation:
      "Эрүүл мэндийн яам, UNICEF Mongolia. Хүүхдийн өвчний цогц менежмент " +
      "(ХӨЦМ) — эмнэлзүйн хүснэгтийн эмхэтгэл. Улаанбаатар; 2019.",
    publisher: "ЭМЯ / UNICEF Mongolia",
    edition: "2019",
    year: 2019,
    tier: "regulatory-mn",
    reuse: {
      kind: "public-domain-mn-law",
      note:
        "ЭМЯ-ны албан ёсны хөтөлбөрийн материал. ДЭМБ/UNICEF-ийн IMCI-г " +
        "Монголд дасгасан хувилбар. Хүснэгтийг бүтнээр хуулахгүй — утгыг " +
        "гаргаж авч, эх сурвалжийг ишлэнэ.",
    },
    lastVerified: "2026-08-17",
    relevanceMn:
      "★★ ЭМЯ-ААР БАТЛАГДСАН, МОНГОЛ ХЭЛ ДЭЭР, ЖИНГИЙН МУЖААР ТУНТАЙ. " +
      "Энэ эх сурвалжид тулгуурласан дүрэм A_mn_approved түвшинд орно. " +
      "Монголын эмч нар үүгээр сургагдсан тул тооцоолуур нь тэдний бодит " +
      "дадалтай нийцнэ. " +
      "⚠️ 2019 он — 2020+ шаардлагыг ГАНЦААРАА хангахгүй тул ДЭМБ-ын " +
      "2022–2024 оны зааврын аль нэгтэй хосолж ишлэгдэнэ. " +
      "⚠️ IMCI 2014-ийн үеийн агуулгатай: WHO 2024 нь цайрыг 20 → 5 мг " +
      "болгож бууруулсан. Зөрчилдвөл conflictNote-д бүртгэж, эмч шийднэ.",
  },

  "who-imci-chartbook-2014": {
    id: "who-imci-chartbook-2014",
    citation:
      "World Health Organization / UNICEF. Integrated Management of Childhood " +
      "Illness (IMCI) — Chart Booklet. Geneva: WHO; March 2014.",
    publisher: "WHO / UNICEF",
    edition: "March 2014",
    year: 2014,
    url: "https://www.who.int/publications/i/item/9789241506823",
    tier: "open",
    reuse: { kind: "cc-by-nc-sa-3.0-igo" },
    lastVerified: "2026-08-17",
    relevanceMn:
      "★ ЖИНГИЙН МУЖААР ТУНГИЙН ХҮСНЭГТ. Анхан шатны тусламжийн эмүүдийг " +
      "(amoxicillin, ciprofloxacin, paracetamol, cotrimoxazole, төмөр, " +
      "A аминдэм, цайр, diazepam, salbutamol) насны/жингийн муж бүрд " +
      "шахмал/мл-ээр шууд заасан. Тооцоолол хийхгүй байхаар зориудаар " +
      "зохиогдсон — бидний схемийн weight_band-д яг тохирно. " +
      "★★ Монголд ХӨЦМ нэрээр ЭМЯ 2000 оноос нэвтрүүлсэн, монгол хэл дээрх " +
      "хувилбар байдаг — тэр баримтыг олж ашиглавал A_mn_approved түвшин болно. " +
      "⚠️ 2014 он — WHO 2024-тэй зөрчилдвөл 2024 давуу (жишээ: цайр 20 → 5 мг).",
  },

  "who-formulary-children-2010": {
    id: "who-formulary-children-2010",
    citation:
      "World Health Organization. WHO Model Formulary for Children 2010. " +
      "Geneva: WHO; 2010. ISBN 9789241599320.",
    publisher: "World Health Organization",
    edition: "1st edition",
    year: 2010,
    url: "https://www.who.int/publications/i/item/9789241599320",
    tier: "open",
    reuse: { kind: "cc-by-nc-sa-3.0-igo" },
    lastVerified: "2026-08-17",
    relevanceMn:
      "★ ЭМЭЭР ИНДЕКСЛЭГДСЭН ЦОРЫН ГАНЦ НЭЭЛТТЭЙ ЭХ СУРВАЛЖ. 240+ эмийн " +
      "хэрэглээ, ТУН, гаж нөлөө, хориглох заалт. WHO-ийн өвчнөөр " +
      "индексэлсэн зааврууд хамардаггүй ангилалуудыг (антигистамин, PPI, " +
      "бөөлжилт намдаах, зүрх судас, таталтын эсрэг) энэ л хамарна. " +
      "⚠️ 2010 он — антибиотикт ГАНЦААРАА ашиглахгүй, AWaRe (2022) давуу. " +
      "Тогтвортой ангилалд (антигистамин, витамин г.м.) хүчинтэй.",
  },

  // ── ТУСЛАХ: хуучин боловч тодорхой хэсэгтээ хүчинтэй ─────────────────────

  "who-pocketbook-2": {
    id: "who-pocketbook-2",
    citation:
      "World Health Organization. Pocket book of hospital care for children: " +
      "guidelines for the management of common childhood illnesses. 2nd ed. Geneva: WHO; 2013.",
    publisher: "World Health Organization",
    edition: "2nd edition (3 дахь хэвлэл гараагүй)",
    year: 2013,
    url: "https://www.who.int/publications/i/item/978-92-4-154837-3",
    tier: "open",
    reuse: {
      kind: "cc-by-nc-sa-3.0-igo",
      note:
        "2017 оноос өмнөх хэвлэл тул албан ёсоор CC лицензээр дахин гараагүй. " +
        "WHO арилжааны бус ашиглалтыг дэмждэг.",
    },
    lastVerified: "2026-08-17",
    relevanceMn:
      "⚠️ ЗЭРЭГЛЭЛ БУУРУУЛСАН. 13 жилийн настай, 3 дахь хэвлэл гараагүй. " +
      "АНТИБИОТИКИЙН ТУНД ГАНЦААРАА АШИГЛАХГҮЙ — AWaRe (2022) болон " +
      "уушгины хатгааны заавар (2024) давуу. " +
      "ХАРИН дараах зүйлд ХҮЧИНТЭЙ ХЭВЭЭР: аюулын шинж тэмдэг (danger signs), " +
      "шингэн эмчилгээ, хүнд хэлбэрийн хоол тэжээлийн дутагдал, дэмжих " +
      "эмчилгээ, эмнэлгийн бус нөхцөлийн зохион байгуулалт.",
  },

  // ───────────────────────────────────────────────────────────────────────────
  // TIER 2 — Монгол улсын албан ёсны эх сурвалж. ЗААВАЛ ДАВУУ ЭРХТЭЙ.
  // ───────────────────────────────────────────────────────────────────────────

  "mn-hdc-guidelines": {
    id: "mn-hdc-guidelines",
    citation:
      "Эрүүл мэндийн хөгжлийн төв. Эмнэлзүйн заавар, удирдамжийн эмхэтгэл. Улаанбаатар.",
    publisher: "Эрүүл мэндийн хөгжлийн төв (ЭМХТ)",
    edition: "цахим эмхэтгэл",
    year: 2025,
    url: "https://hdc.gov.mn/post/1141/",
    tier: "regulatory-mn",
    reuse: { kind: "public-domain-mn-law" },
    lastVerified: "2026-08-17",
    relevanceMn:
      "ЭМЯ-ны сайдын тушаалаар батлагдсан. Олон улсын эх сурвалжтай ЗӨРЧИЛДВӨЛ " +
      "Монголын эмчийн хувьд ЭНЭ ДАВУУ. Хүүхдэд хамаатай: астма, уушгины хатгаа, " +
      "яаралтай тусламжийн эрэмбэ. Анхаар: сайтын зарим PDF линк буруу " +
      "(хатгаа/АБӨ/астма гурав нэг л A130.pdf руу заасан) — эх файлыг тус тусад нь баталгаажуулах.",
  },

  "mn-drug-registry": {
    id: "mn-drug-registry",
    citation:
      "Эм, эмнэлгийн хэрэгслийн хяналт, зохицуулалтын газар. " +
      "Монгол Улсын эмийн бүртгэлд бүртгэлтэй эмийн жагсаалт.",
    publisher: "ЭЭХХЗГ / ЭМЯ",
    edition: "тогтмол шинэчлэгддэг",
    year: 2026,
    url: "https://www.emiinjor.mn/",
    tier: "regulatory-mn",
    reuse: { kind: "public-domain-mn-law" },
    lastVerified: "2026-08-17",
    relevanceMn:
      "~3,900 эм бүртгэлтэй. ТУНГИЙН эх сурвалж БИШ — харин ямар concentration, " +
      "ямар formulation Монголд БОДИТООР байгааг тодорхойлно. " +
      "Amoxicillin 400mg/5ml Монголд байхгүй бол UI дээр санал болгох нь утгагүй. " +
      "formulation.availableInMn талбарын эх сурвалж.",
  },

  "mn-druginfo-spc": {
    id: "mn-druginfo-spc",
    citation:
      "Эрүүл мэндийн яам. Бүртгэлтэй эм, оношлуур, эрүүл мэндийн нэмэлт " +
      "бүтээгдэхүүний мэдээллийн сан (LicemedWeb) — зөвшөөрөгдсөн хэрэглэх заавар.",
    publisher: "ЭМЯ / ЭЭХХЗГ",
    edition: "цахим сан, тогтмол шинэчлэгддэг",
    year: 2026,
    url: "http://druginfo.mohs.mn/",
    tier: "regulatory-mn",
    reuse: {
      kind: "public-domain-mn-law",
      note:
        "Төрийн нээлттэй мэдээллийн сан. Гэхдээ ЗААВРЫН ТЕКСТ-ийг бүтээгдэхүүний " +
        "лиценз эзэмшигч бичсэн тул урт хэсгийг бүтнээр нь дахин нийтлэхгүй. " +
        "Бүтэцтэй БАРИМТ (тун хэмжээ, эмийн хэлбэр, олгох нөхцөл, хориглох заалт) " +
        "гаргаж авч, эх сурвалжийг ишлэнэ.",
    },
    lastVerified: "2026-08-17",
    relevanceMn:
      "⚠️ ТУНГИЙН ГОЛ ЭХ СУРВАЛЖ БОЛГОЖ БОЛОХГҮЙ. Заавар дахь тун нь бүртгэлийн " +
      "үед ирүүлсэн, ихэвчлэн хуучирсан байдаг (жишээ: Амоксан-ий заавар " +
      "20–40 мг/кг/өдөр гэсэн бол WHO 40–50, хүнд халдварт 80–90 мг/кг/өдөр). " +
      "ХАРИН дараах зүйлд ХАМГИЙН САЙН эх сурвалж: " +
      "(1) Монголд бодитоор байгаа concentration/formulation, " +
      "(2) кирилл INN нэршил (латин INN-тэй тааруулахад), " +
      "(3) олгох нөхцөл (жороор/жоргүй/мансууруулах), " +
      "(4) хориглох заалт, гаж нөлөө монгол хэлээр, " +
      "(5) ЗШЭ/Хүүхэд/ тэмдэглэгээ — хүүхдэд зөвшөөрөгдсөн заавартай эсэх, " +
      "(6) бүртгэлийн хүчинтэй хугацаа.",
  },

  // ───────────────────────────────────────────────────────────────────────────
  // TIER 3 — Зөвхөн БАТАЛГААЖУУЛАЛТАД. ХУУЛЖ БОЛОХГҮЙ.
  // ───────────────────────────────────────────────────────────────────────────

  "rch-melbourne-cpg": {
    id: "rch-melbourne-cpg",
    citation:
      "The Royal Children's Hospital Melbourne. Clinical Practice Guidelines " +
      "— Acute pain management.",
    publisher: "RCH Melbourne",
    edition: "цахим, тогтмол шинэчлэгддэг (Acute pain management: 2024 оны 10 сард шинэчилсэн)",
    year: 2024,
    url: "https://www.rch.org.au/clinicalguide/guideline_index/Analgesia_and_Sedation/",
    tier: "cite-only",
    reuse: {
      kind: "cite-only",
      note:
        "Үнэ төлбөргүй харна, гэхдээ RCH-ийн зохиогчийн эрхтэй. " +
        "Хүснэгт, өгүүлбэр ХУУЛАХГҮЙ — тунгийн УТГЫГ гаргаж авч, өөрийн " +
        "монгол текстээр бичиж, эх сурвалжийг ишлэнэ. Тоо нь баримт тул " +
        "зохиогчийн эрхээр хамгаалагддаггүй.",
    },
    lastVerified: "2026-08-20",
    relevanceMn: "Чанартай, тогтмол шинэчлэгддэг, үнэ төлбөргүй. Cross-check-ийн гол хэрэгсэл.",
  },

  "rch-melbourne-antimicrobial": {
    id: "rch-melbourne-antimicrobial",
    citation:
      "The Royal Children's Hospital Melbourne. Clinical Practice Guidelines " +
      "— Antimicrobial guidelines.",
    publisher: "RCH Melbourne",
    edition: "цахим, тогтмол шинэчлэгддэг (сүүлд шинэчилсэн 2026-10)",
    year: 2026,
    url: "https://www.rch.org.au/clinicalguide/guideline_index/Antimicrobial_guidelines/",
    tier: "cite-only",
    reuse: {
      kind: "cite-only",
      note:
        "Үнэ төлбөргүй харна, гэхдээ RCH-ийн зохиогчийн эрхтэй. " +
        "Хүснэгт, өгүүлбэр ХУУЛАХГҮЙ — тунгийн УТГЫГ гаргаж авч, өөрийн " +
        "монгол текстээр бичиж, эх сурвалжийг ишлэнэ.",
    },
    lastVerified: "2026-10-30",
    relevanceMn:
      "★ Хүүхдийн эмнэлгийн эмпирик антибиотикийн заавар — заалт бүрд " +
      "мг/кг, дээд тун, давтамжийг нэг хүснэгтэд өгнө. MSF-тэй хамт " +
      "антибиотикийн хоёр дахь бие даасан баталгаажуулалт болно.",
  },

  "rch-melbourne-gastroenteritis": {
    id: "rch-melbourne-gastroenteritis",
    citation:
      "The Royal Children's Hospital Melbourne. Clinical Practice Guidelines " +
      "— Gastroenteritis.",
    publisher: "RCH Melbourne",
    edition: "цахим, тогтмол шинэчлэгддэг (сүүлд шинэчилсэн 2025-08)",
    year: 2025,
    url: "https://www.rch.org.au/clinicalguide/guideline_index/Gastroenteritis/",
    tier: "cite-only",
    reuse: {
      kind: "cite-only",
      note:
        "Үнэ төлбөргүй харна, гэхдээ RCH-ийн зохиогчийн эрхтэй. " +
        "Хүснэгт, өгүүлбэр ХУУЛАХГҮЙ — тунгийн УТГЫГ гаргаж авч, өөрийн " +
        "монгол текстээр бичиж, эх сурвалжийг ишлэнэ.",
    },
    lastVerified: "2026-08-20",
    relevanceMn:
      "★ Суулгалт/бөөлжилттэй хүүхдэд ондансетрон хэрэглэх стандарт " +
      "заавар — жингийн мужаар анхны тунг, mg/кг томьёог хоёуланг нь " +
      "өгдөг. MSF-тэй хамт хоёр дахь бие даасан баталгаажуулалт болно.",
  },

  "rch-melbourne-urticaria": {
    id: "rch-melbourne-urticaria",
    citation:
      "The Royal Children's Hospital Melbourne. Clinical Practice Guidelines " +
      "— Urticaria.",
    publisher: "RCH Melbourne",
    edition: "цахим, тогтмол шинэчлэгддэг (сүүлд шинэчилсэн 2023-03)",
    year: 2023,
    url: "https://www.rch.org.au/clinicalguide/guideline_index/Urticaria/",
    tier: "cite-only",
    reuse: {
      kind: "cite-only",
      note:
        "Үнэ төлбөргүй харна, гэхдээ RCH-ийн зохиогчийн эрхтэй. " +
        "Хүснэгт, өгүүлбэр ХУУЛАХГҮЙ — тунгийн УТГЫГ гаргаж авч, өөрийн " +
        "монгол текстээр бичиж, эх сурвалжийг ишлэнэ.",
    },
    lastVerified: "2026-11-04",
    relevanceMn:
      "★ Цочмог чонон хөрвөсөд цетиризины тунг насны мужаар (6 сар–18 нас) " +
      "өгнө. ⚠️ Одоогоор ганц эх сурвалж (known-gaps.ts).",
  },

  "rch-melbourne-croup": {
    id: "rch-melbourne-croup",
    citation:
      "The Royal Children's Hospital Melbourne. Clinical Practice Guidelines " +
      "— Croup (laryngotracheobronchitis).",
    publisher: "RCH Melbourne",
    edition: "цахим, тогтмол шинэчлэгддэг (сүүлд шинэчилсэн 2024-09)",
    year: 2024,
    url: "https://www.rch.org.au/clinicalguide/guideline_index/Croup_Laryngotracheobronchitis/",
    tier: "cite-only",
    reuse: {
      kind: "cite-only",
      note:
        "Үнэ төлбөргүй харна, гэхдээ RCH-ийн зохиогчийн эрхтэй. " +
        "Хүснэгт, өгүүлбэр ХУУЛАХГҮЙ — тунгийн УТГЫГ гаргаж авч, өөрийн " +
        "монгол текстээр бичиж, эх сурвалжийг ишлэнэ.",
    },
    lastVerified: "2026-11-04",
    relevanceMn: "Цочмог ларинготрахеитын (croup) хүнд байдлаар дексаметазоны тун (0.15 / 0.6 мг/кг, дээд 12 мг).",
  },

  "rch-melbourne-whooping-cough": {
    id: "rch-melbourne-whooping-cough",
    citation:
      "The Royal Children's Hospital Melbourne. Clinical Practice Guidelines " +
      "— Whooping cough (pertussis).",
    publisher: "RCH Melbourne",
    edition: "цахим, тогтмол шинэчлэгддэг (сүүлд шинэчилсэн 2025-05)",
    year: 2025,
    url: "https://www.rch.org.au/clinicalguide/guideline_index/Whooping_Cough_Pertussis/",
    tier: "cite-only",
    reuse: {
      kind: "cite-only",
      note:
        "Үнэ төлбөргүй харна, гэхдээ RCH-ийн зохиогчийн эрхтэй. " +
        "Хүснэгт, өгүүлбэр ХУУЛАХГҮЙ — тунгийн УТГЫГ гаргаж авч, өөрийн " +
        "монгол текстээр бичиж, эх сурвалжийг ишлэнэ.",
    },
    lastVerified: "2026-11-04",
    relevanceMn: "Хөхүүл ханиадад макролидын (азитромицин, кларитромицин) хүүхдийн тун.",
  },

  "rch-melbourne-resuscitation": {
    id: "rch-melbourne-resuscitation",
    citation:
      "The Royal Children's Hospital Melbourne. Clinical Practice Guidelines " +
      "— Resuscitation.",
    publisher: "RCH Melbourne",
    edition: "цахим, тогтмол шинэчлэгддэг (сүүлд шинэчилсэн 2025-12)",
    year: 2025,
    url: "https://www.rch.org.au/clinicalguide/guideline_index/resuscitation/",
    tier: "cite-only",
    reuse: {
      kind: "cite-only",
      note:
        "Үнэ төлбөргүй харна, гэхдээ RCH-ийн зохиогчийн эрхтэй. " +
        "Хүснэгт, өгүүлбэр ХУУЛАХГҮЙ — тунгийн УТГЫГ гаргаж авч, өөрийн " +
        "монгол текстээр бичиж, эх сурвалжийг ишлэнэ.",
    },
    lastVerified: "2026-11-04",
    relevanceMn: "Сэхээн амьдруулалтын үндсэн эм (адреналин 10 мкг/кг, глюкоз, болюс), дефибрилляци.",
  },

  "rch-melbourne-hypoglycaemia": {
    id: "rch-melbourne-hypoglycaemia",
    citation:
      "The Royal Children's Hospital Melbourne. Clinical Practice Guidelines " +
      "— Hypoglycaemia.",
    publisher: "RCH Melbourne",
    edition: "цахим, тогтмол шинэчлэгддэг (сүүлд шинэчилсэн 2025-08)",
    year: 2025,
    url: "https://www.rch.org.au/clinicalguide/guideline_index/Hypoglycaemia/",
    tier: "cite-only",
    reuse: {
      kind: "cite-only",
      note:
        "Үнэ төлбөргүй харна, гэхдээ RCH-ийн зохиогчийн эрхтэй. " +
        "Хүснэгт, өгүүлбэр ХУУЛАХГҮЙ — тунгийн УТГЫГ гаргаж авч, өөрийн " +
        "монгол текстээр бичиж, эх сурвалжийг ишлэнэ.",
    },
    lastVerified: "2026-11-04",
    relevanceMn: "Гипогликемид глюкоз 10% 2 мл/кг.",
  },

  "rch-melbourne-iv-fluids": {
    id: "rch-melbourne-iv-fluids",
    citation:
      "The Royal Children's Hospital Melbourne. Clinical Practice Guidelines " +
      "— Intravenous fluids.",
    publisher: "RCH Melbourne",
    edition: "цахим, тогтмол шинэчлэгддэг (сүүлд шинэчилсэн 2026-01)",
    year: 2026,
    url: "https://www.rch.org.au/clinicalguide/guideline_index/Intravenous_fluids/",
    tier: "cite-only",
    reuse: {
      kind: "cite-only",
      note:
        "Үнэ төлбөргүй харна, гэхдээ RCH-ийн зохиогчийн эрхтэй. " +
        "Хүснэгт, өгүүлбэр ХУУЛАХГҮЙ — тунгийн УТГЫГ гаргаж авч, өөрийн " +
        "монгол текстээр бичиж, эх сурвалжийг ишлэнэ.",
    },
    lastVerified: "2026-11-04",
    relevanceMn: "Шокийн болюс 10–20 мл/кг (0.9% NaCl), maintenance шингэн.",
  },

  "starship-nz": {
    id: "starship-nz",
    citation: "Starship Child Health. Clinical Guidelines. Auckland, New Zealand.",
    publisher: "Starship Child Health",
    edition: "цахим, тогтмол шинэчлэгддэг",
    year: 2025,
    url: "https://starship.org.nz/guidelines/",
    tier: "cite-only",
    reuse: { kind: "cite-only", note: "Зохиогчийн эрхтэй. Зөвхөн cross-check." },
    lastVerified: "2026-08-17",
    relevanceMn: "RCH-тэй хамт хоёр дахь бие даасан баталгаажуулалт болно.",
  },

  "chq-antibiocard": {
    id: "chq-antibiocard",
    citation:
      "Children's Health Queensland Hospital and Health Service. " +
      "Paediatric Antibiocard: Empirical Antibiotic Guidelines. " +
      "CHQ-GDL-01202, V12.0.",
    publisher: "Children's Health Queensland (Queensland Health)",
    edition: "V12.0 (батлагдсан 2026-06-23, хүчинтэй 2026-07-30 — 2031 хүртэл)",
    year: 2026,
    url: "https://www.childrens.health.qld.gov.au/__data/assets/pdf_file/0037/176878/Antibiocard.pdf",
    tier: "cite-only",
    reuse: {
      kind: "cite-only",
      note:
        "Queensland Health-ийн албан ёсны эмнэлзүйн заавар, үнэ төлбөргүй " +
        "PDF. Тодорхой CC лиценз заагаагүй тул cite-only гэж үзэв — " +
        "хүснэгт хуулахгүй, тунгийн утгыг гаргаж авч ишлэнэ.",
    },
    lastVerified: "2026-08-20",
    relevanceMn:
      "★ Австралийн муж улсын хүүхдийн эмнэлгийн сүлжээний эмпирик " +
      "антибиотикийн заавар — жил бүр шинэчлэгддэг, өвчлөлөөр " +
      "индексэлсэн, mg/kg тунгаа тодорхой заасан. RCH-тэй ижил зэрэглэлийн " +
      "Австралийн эх сурвалж боловч ӨӨР байгууллага тул бие даасан " +
      "хоёр дахь баталгаажуулалт болно.",
  },

  "pch-medication-manual": {
    id: "pch-medication-manual",
    citation:
      "Perth Children's Hospital, Child and Adolescent Health Service " +
      "(WA Health). Medication Management Manual — Monograph: Diazepam.",
    publisher: "Perth Children's Hospital (WA Health, Australia)",
    edition: "сүүлд хянасан 2026-01, батлагдсан 2026-03, дараагийн review 2029-02",
    year: 2026,
    url: "https://pch.health.wa.gov.au/~/media/Files/Hospitals/PCH/General-documents/Health-professionals/MedicationMonographs/Diazepam.pdf",
    tier: "cite-only",
    reuse: {
      kind: "cite-only",
      note:
        "Western Australia-ийн эрүүл мэндийн албаны албан ёсны заавар, " +
        "үнэ төлбөргүй PDF. Тодорхой CC лиценз заагаагүй тул cite-only.",
    },
    lastVerified: "2026-08-20",
    relevanceMn:
      "★ Австралийн хүүхдийн эмнэлгийн эмийн зааврын дэлгэрэнгүй " +
      "monograph — заалт тус бүрээр (булчингийн таталт, түгшүүр, " +
      "premedication, эпилепсийн статус) ялгаатай mg/kg тунтай. " +
      "⚠️ Одоогоор энэ эм дээр ганц эх сурвалж — хоёр дахь нь дутуу " +
      "(known-gaps.ts-г үз).",
  },

  "pch-phenobarbital-monograph": {
    id: "pch-phenobarbital-monograph",
    citation:
      "Perth Children's Hospital, Child and Adolescent Health Service " +
      "(WA Health). Medication Management Manual — Monograph: Phenobarbital.",
    publisher: "Perth Children's Hospital (WA Health, Australia)",
    edition: "сүүлд хянасан 2023-11, батлагдсан 2024-05, endorsed 2024-06, дараагийн review 2026-11",
    year: 2024,
    url: "https://www.pch.health.wa.gov.au/~/media/Files/Hospitals/PCH/General-documents/Health-professionals/MedicationMonographs/Phenobarbital.pdf",
    tier: "cite-only",
    reuse: {
      kind: "cite-only",
      note:
        "Western Australia-ийн эрүүл мэндийн албаны албан ёсны заавар, " +
        "үнэ төлбөргүй PDF. Тодорхой CC лиценз заагаагүй тул cite-only.",
    },
    lastVerified: "2026-08-20",
    relevanceMn:
      "★ Ерөнхий хүүхдийн (4 долоо хоногоос 18 нас хүртэл) фенобарбиталын " +
      "уух/IV тунг заалт бүрээр нарийн зааж, эхлэх тун → аажим нэмэгдүүлэх " +
      "→ ердийн барих тун гэсэн titration схемийг тодорхой заасан цорын " +
      "ганц эх сурвалж. Нярайн (<4 долоо хоног) тунг тусад нь заасан " +
      "'Neonatal Medication Protocols'-руу чиглүүлдэг тул нярайн тунг " +
      "энд ОРУУЛААГҮЙ.",
  },

  "pch-captopril-monograph": {
    id: "pch-captopril-monograph",
    citation:
      "Perth Children's Hospital, Child and Adolescent Health Service " +
      "(WA Health). Medication Management Manual — Monograph: Captopril.",
    publisher: "Perth Children's Hospital (WA Health, Australia)",
    edition: "сүүлд хянасан 2023-12, батлагдсан 2024-01, endorsed 2024-02, дараагийн review 2026-12",
    year: 2023,
    url: "https://www.pch.health.wa.gov.au/~/media/Files/Hospitals/PCH/General-documents/Health-professionals/MedicationMonographs/Captopril.pdf",
    tier: "cite-only",
    reuse: {
      kind: "cite-only",
      note:
        "Western Australia-ийн эрүүл мэндийн албаны албан ёсны заавар, " +
        "үнэ төлбөргүй PDF. Тодорхой CC лиценз заагаагүй тул cite-only.",
    },
    lastVerified: "2026-11-04",
    relevanceMn:
      "★ ≥4 долоо хоногтой хүүхдийн каптоприлын тунг насны бүлгээр " +
      "(4 д.х–12 сар, 1–12 нас, 12–18 нас) өгнө. Нярайг 'Neonatal " +
      "Medication Protocols'-руу чиглүүлдэг. ⚠️ Ганц эх сурвалж (known-gaps.ts).",
  },

  "pch-furosemide-monograph": {
    id: "pch-furosemide-monograph",
    citation:
      "Perth Children's Hospital, Child and Adolescent Health Service " +
      "(WA Health). Medication Management Manual — Monograph: Furosemide (Frusemide).",
    publisher: "Perth Children's Hospital (WA Health, Australia)",
    edition: "сүүлд хянасан 2024-07, батлагдсан 2026-09, endorsed 2026-10, дараагийн review 2027-07",
    year: 2024,
    url: "https://www.pch.health.wa.gov.au/~/media/Files/Hospitals/PCH/General-documents/Health-professionals/MedicationMonographs/Furosemide.pdf",
    tier: "cite-only",
    reuse: {
      kind: "cite-only",
      note:
        "Western Australia-ийн эрүүл мэндийн албаны албан ёсны заавар, " +
        "үнэ төлбөргүй PDF. Тодорхой CC лиценз заагаагүй тул cite-only.",
    },
    lastVerified: "2026-11-03",
    relevanceMn:
      "★ ≥4 долоо хоногтой хүүхдийн фуросемидын уух/IV тунг өгнө. Нярайн " +
      "тунг 'Neonatal Medication Protocols'-руу чиглүүлдэг тул энд " +
      "ОРУУЛААГҮЙ. WHO Model Formulary for Children (2010)-ийн хоёр дахь " +
      "2020+ баталгаажуулалт.",
  },

  "qcg-neonatal-omeprazole": {
    id: "qcg-neonatal-omeprazole",
    citation:
      "Queensland Clinical Guidelines. Neonatal monograph: Omeprazole. " +
      "ID NMedQ23.105-V1-R28. Queensland Health.",
    publisher: "Queensland Health (Clinical Excellence Queensland)",
    edition: "V1 (хүчинтэй 2023-06-13, дараагийн review 2028-06-13)",
    year: 2023,
    url: "https://www.health.qld.gov.au/__data/assets/pdf_file/0027/1225485/nmq-omeprazole.pdf",
    tier: "cite-only",
    reuse: {
      kind: "cite-only",
      note:
        "Queensland Health-ийн албан ёсны эмнэлзүйн заавар, үнэ төлбөргүй " +
        "PDF. Тодорхой CC лиценз заагаагүй тул cite-only гэж үзэв — " +
        "хүснэгт хуулахгүй, тунгийн утгыг гаргаж авч ишлэнэ.",
    },
    lastVerified: "2026-08-20",
    relevanceMn:
      "★ НЯРАЙН тунгийн монограф — эхлэх 1 мг/кг/өдөр, 7–14 хоногийн дараа " +
      "хариу үнэлж, шаардлагатай бол 0.5 мг/кг/өдрөөр нэмэгдүүлж, дээд " +
      "2.5 мг/кг/өдөр хүртэл titration хийдэг. MSF-ийн <5кг бүлгийн " +
      "0.7–1.4 мг/кг (дээд 2.8 мг/кг)-тэй хэмжээгээрээ нийцнэ — жижиг " +
      "нярай/өвчтөнд хоёр дахь бие даасан баталгаажуулалт болно. " +
      "⚠️ ≥5кг жинтэй хүүхдийн тогтмол мг тунг (5/10/20мг) баталгаажуулахгүй " +
      "— зөвхөн нярайн mg/kg titration схемийг л хамарна.",
  },

  "childrens-mn-cap-2025": {
    id: "childrens-mn-cap-2025",
    citation:
      "Children's Minnesota. Clinical Guideline — Community Acquired " +
      "Pneumonia (CAP), Age 2 months–17 years.",
    publisher: "Children's Minnesota",
    edition: "Rev 10/25 (хянасан: Herring), дараагийн review 2028-10",
    year: 2025,
    url: "https://www.childrensmn.org/references/cds/community-acquired-pneumonia-guidelines.pdf",
    tier: "cite-only",
    reuse: {
      kind: "cite-only",
      note:
        "АНУ-ын хүүхдийн эмнэлгийн албан ёсны заавар, үнэ төлбөргүй PDF. " +
        "Тодорхой CC лиценз заагаагүй тул cite-only гэж үзэв — хүснэгт " +
        "хуулахгүй, тунгийн утгыг гаргаж авч ишлэнэ.",
    },
    lastVerified: "2026-08-20",
    relevanceMn:
      "★ WHO 2024-ийн 40мг/кг/тун bd (=80мг/кг/өдөр)-той ХОЛБООТОЙ бие " +
      "даасан баталгаажуулалт: АНУ-ын CAP заавар 45мг/кг/тун bd " +
      "(=90мг/кг/өдөр, дээд 2000мг/тун) зөвлөдөг. Тайлбар (beta-lactam " +
      "note 1): «pneumococcus-ийн пенициллинд тэсвэржилт орон нутагт бага " +
      "тул өндөр тунгийн амоксициллин хангалттай» — өөрөөр хэлбэл 90мг/кг " +
      "нь АНУ-ын тэсвэржилтийн нөхцөл дэх зөвлөмж, WHO-ийн 80мг/кг нь бүх " +
      "орны (Монгол зэрэг) нөхцөлд зориулсан зөвлөмж. Хоёулаа ХӨЦМ/бүртгэлийн " +
      "хуучин 40мг/кг/ӨДӨР-ийн зэрэгцээ өндөр тунгийн парадигмд нийцэж " +
      "байгаа нь чухал — тоо ойролцоо (80 vs 90), зөвхөн эх сурвалж, орон " +
      "өөр.",
  },

  "msf-clinical-guidelines": {
    id: "msf-clinical-guidelines",
    citation:
      "Médecins Sans Frontières. Clinical guidelines — diagnosis and treatment manual.",
    publisher: "Médecins Sans Frontières (MSF)",
    edition: "цахим, бүлэг бүр «Last updated» огноотой",
    year: 2024,
    url: "https://medicalguidelines.msf.org/en/viewport/CG/english/clinical-guidelines-16686604.html",
    tier: "cite-only",
    reuse: {
      kind: "cite-only",
      note:
        "Үнэ төлбөргүй харна, MSF-ийн зохиогчийн эрхтэй. Хүснэгт, өгүүлбэр " +
        "ХУУЛАХГҮЙ — тунгийн УТГЫГ гаргаж, монголоор бичиж ишлэнэ.",
    },
    lastVerified: "2026-11-04",
    relevanceMn:
      "Өвчнөөр индексэлсэн эмнэлзүйн заавар (Essential drugs-аас тусдаа ном) — " +
      "круп г.м. заалтад хүүхдийн мг/кг тунг өгнө.",
  },

  "msf-paediatric-care-2024": {
    id: "msf-paediatric-care-2024",
    citation:
      "Médecins Sans Frontières. Paediatric care — clinical and therapeutic guidelines. 2024 edition.",
    publisher: "Médecins Sans Frontières (MSF)",
    edition: "2024 edition (1st ed. 2023)",
    year: 2024,
    url: "https://medicalguidelines.msf.org/sites/default/files/2024-10/MSF_Paediatric%20care_2024.pdf",
    tier: "cite-only",
    reuse: {
      kind: "cite-only",
      note:
        "Үнэ төлбөргүй PDF, MSF-ийн зохиогчийн эрхтэй. Хүснэгт, өгүүлбэр ХУУЛАХГҮЙ — " +
        "тунгийн утгыг гаргаж монголоор бичиж ишлэнэ.",
    },
    lastVerified: "2026-11-04",
    relevanceMn:
      "★ Хүүхдийн яаралтай тусламж, сэхээн амьдруулалт (адреналин, глюкоз, таталт, " +
      "анафилакси) — мг/кг тун, 2020+ (Шат 7).",
  },

  "msf-essential-drugs": {
    id: "msf-essential-drugs",
    citation:
      "Médecins Sans Frontières. Essential drugs — practical guidelines.",
    publisher: "Médecins Sans Frontières (MSF)",
    edition: "2026 оны 1 сарын хэвлэл (сүүлд шинэчилсэн: 2026 оны 6 сар)",
    year: 2026,
    url: "https://medicalguidelines.msf.org/en/viewport/EssDr/english/essential-drugs-16682376.html",
    tier: "cite-only",
    reuse: {
      kind: "cite-only",
      note:
        "Үнэ төлбөргүй харна, гэхдээ MSF-ийн зохиогчийн эрхтэй " +
        "(«No reproduction, translation and adaptation may be done without " +
        "the prior permission of the Copyright owner»). Хүснэгт, өгүүлбэр " +
        "ХУУЛАХГҮЙ — тунгийн УТГЫГ гаргаж авч, өөрийн монгол текстээр бичиж, " +
        "эх сурвалжийг ишлэнэ.",
    },
    lastVerified: "2026-08-20",
    relevanceMn:
      "★ Олон улсын гуманитар анагаах ухааны байгууллагын эмнэлзүйн " +
      "зааврын гарын авлага. Эм тус бүрийн хуудсанд «Last updated» огноотой. " +
      "RCH-тэй хамт хоёр дахь бие даасан баталгаажуулалт болно. Насны " +
      "мужаар (жишээ нь <1 сар / ≥1 сар / >3 сар) тунгийн ялгааг тодорхой " +
      "заасан тул хүүхдийн тунгийн эх сурвалж болгоход тохиромжтой. " +
      "⚠️ Retracted WHO 2012 «Persisting pain in children» зааврыг ОРЛУУЛАХ " +
      "зорилгоор сонгосон (тэр эх сурвалжийг ДЭМБ 2020 онд буцаан татсан).",
  },

  // ───────────────────────────────────────────────────────────────────────────
  // ЗОХИЦУУЛАГЧ — хүүхдийн эмнэлгийн заавар байхгүй үед (эмчийн шийдвэр 2026-11-03)
  // ───────────────────────────────────────────────────────────────────────────

  "ema-metoclopramide-referral-2013": {
    id: "ema-metoclopramide-referral-2013",
    citation:
      "European Medicines Agency. Metoclopramide-containing medicines — " +
      "Article 31 referral, Annex III: amendments to the summary of product " +
      "characteristics and package leaflet.",
    publisher: "European Medicines Agency (EMA) / CMDh",
    edition: "Article 31 referral, CMDh-ийн байр суурь 2013-12",
    year: 2013,
    url: "https://www.ema.europa.eu/en/documents/referral/metoclopramide-article-31-referral-annex-iii_en.pdf",
    tier: "cite-only",
    reuse: {
      kind: "cite-only",
      note:
        "EMA-ийн нийтийн баримт. Эх сурвалжийг заан ишлэнэ; хүснэгт, өгүүлбэр " +
        "хуулахгүй — тунгийн утгыг гаргаж монголоор бичнэ.",
    },
    lastVerified: "2026-11-03",
    relevanceMn:
      "★ ЕХ-ны бүх метоклопрамидын бүтээгдэхүүний шошгыг нэгтгэсэн " +
      "зохицуулагчийн шийдвэр: 1–18 насанд 0.1–0.15 мг/кг × 3 хүртэл, хоногт " +
      "дээд 0.5 мг/кг, <1 насанд хориглосон, хоёрдугаар сонголт. " +
      "⚠️ 2013 он — 2020+ шаардлагыг хангахгүй (known-gaps.ts).",
  },

  "rch-melbourne-adrenaline-bolus": {
    id: "rch-melbourne-adrenaline-bolus",
    citation:
      "The Royal Children's Hospital Melbourne. Nursing guideline — Adrenaline " +
      "and Fluid bolus administration in Resuscitation.",
    publisher: "RCH Melbourne",
    edition: "цахим (2026-12-18-нд үзсэн)",
    year: 2025,
    url: "https://rch.org.au/rchcpg/hospital_clinical_guideline_index/Adrenaline_and_Fluid_bolus_administration_in_Resuscitation",
    tier: "cite-only",
    reuse: { kind: "cite-only", note: "RCH-ийн зохиогчийн эрхтэй. Утгыг гаргаж, монголоор бичнэ." },
    lastVerified: "2026-12-18",
    relevanceMn: "1 мг/мл адреналиныг IV/IO-д шингэлэх арга (1 мл + 9 мл 0.9% NaCl).",
  },

  "mhra-metoclopramide-dsu": {
    id: "mhra-metoclopramide-dsu",
    citation:
      "Medicines and Healthcare products Regulatory Agency. Drug Safety Update — " +
      "Metoclopramide: risk of neurological adverse effects.",
    publisher: "MHRA (Их Британи)",
    edition: "Drug Safety Update",
    year: 2014,
    url: "https://www.gov.uk/drug-safety-update/metoclopramide-risk-of-neurological-adverse-effects",
    tier: "cite-only",
    reuse: { kind: "cite-only", note: "Их Британийн засгийн газрын нийтийн баримт. Утгыг гаргаж, монголоор бичнэ." },
    lastVerified: "2026-12-18",
    relevanceMn:
      "Хүүхдэд 1–18 насанд 0.1–0.15 мг/кг × 3 хүртэл, хоногт дээд 0.5 мг/кг, ≤5 хоног; " +
      "зөвхөн химийн эмчилгээний хожуу бөөлжилт ба мэс заслын дараах бөөлжилтөд.",
  },

  "aemps-acetylcysteine-paediatric-smpc": {
    id: "aemps-acetylcysteine-paediatric-smpc",
    citation:
      "Agencia Española de Medicamentos y Productos Sanitarios (AEMPS), CIMA. " +
      "Ficha técnica — acetilcisteína 20 mg/ml solución oral pediátrica " +
      "(nº registro 63512).",
    publisher: "AEMPS (Испанийн эм, эмнэлгийн хэрэгслийн агентлаг)",
    edition: "Fecha de la revisión del texto: 09/2020",
    year: 2020,
    url: "https://cima.aemps.es/cima/dochtml/ft/63512/FT_63512.html",
    tier: "cite-only",
    reuse: {
      kind: "cite-only",
      note:
        "ЕХ-ны гишүүн улсын зохицуулагчийн нийтийн баримт. Худалдааны нэрийг " +
        "оруулахгүй; тунгийн утгыг гаргаж монголоор бичиж, эх сурвалжийг ишлэнэ.",
    },
    lastVerified: "2026-11-04",
    relevanceMn:
      "Хүүхдийн амаар салс шингэрүүлэх ацетилцистеины тунг насны мужаар " +
      "(2–7 нас, 7+) өгсөн, <2 насанд хориглосон зохицуулагчийн шошго. " +
      "Хүүхдийн эмнэлгийн заавар байхгүй тул эмчийн шийдвэрээр (2026-11-04). " +
      "⚠️ Ганц эх сурвалж (known-gaps.ts).",
  },

  "aemps-loratadine-syrup-smpc": {
    id: "aemps-loratadine-syrup-smpc",
    citation:
      "Agencia Española de Medicamentos y Productos Sanitarios (AEMPS), CIMA. " +
      "Ficha técnica — loratadina 1 mg/ml jarabe (nº registro 64243).",
    publisher: "AEMPS (Испанийн эм, эмнэлгийн хэрэгслийн агентлаг)",
    edition: "Fecha de la revisión del texto: 03/2026",
    year: 2026,
    url: "https://cima.aemps.es/cima/dochtml/ft/64243/FT_64243.html",
    tier: "cite-only",
    reuse: {
      kind: "cite-only",
      note:
        "ЕХ-ны гишүүн улсын зохицуулагчийн нийтийн баримт. Худалдааны нэрийг " +
        "оруулахгүй; тунгийн утгыг гаргаж монголоор бичиж, эх сурвалжийг ишлэнэ.",
    },
    lastVerified: "2026-11-04",
    relevanceMn:
      "Лоратадины хүүхдийн тун жингээр (≤30 кг 5 мг, >30 кг 10 мг). Зохицуулагчийн шошго (tiers 3c) — эмчийн зөвшөөрлөөр (2026-11-04).",
  },

  "aemps-cetirizine-solution-smpc": {
    id: "aemps-cetirizine-solution-smpc",
    citation:
      "Agencia Española de Medicamentos y Productos Sanitarios (AEMPS), CIMA. " +
      "Ficha técnica — cetirizina 1 mg/ml solución oral (nº registro 80453).",
    publisher: "AEMPS (Испанийн эм, эмнэлгийн хэрэгслийн агентлаг)",
    edition: "Fecha de la revisión del texto: 11/2025",
    year: 2025,
    url: "https://cima.aemps.es/cima/dochtml/ft/80453/FT_80453.html",
    tier: "cite-only",
    reuse: {
      kind: "cite-only",
      note:
        "ЕХ-ны гишүүн улсын зохицуулагчийн нийтийн баримт. Худалдааны нэрийг " +
        "оруулахгүй; тунгийн утгыг гаргаж монголоор бичиж, эх сурвалжийг ишлэнэ.",
    },
    lastVerified: "2026-11-04",
    relevanceMn:
      "Цетиризины хүүхдийн тун насаар (2–6, 6–12, >12 нас). Зохицуулагчийн шошго (tiers 3c) — эмчийн зөвшөөрлөөр (2026-11-04).",
  },

  // ───────────────────────────────────────────────────────────────────────────
  // ЗӨВХӨН ЗӨРҮҮ ШИЙДЭХ (tie-breaker) — ердийн баталгаажуулалтад тоолохгүй.
  // ───────────────────────────────────────────────────────────────────────────

  "bnfc": {
    id: "bnfc",
    citation:
      "Joint Formulary Committee. BNF for Children. BMJ Group, " +
      "Pharmaceutical Press and RCPCH Publications (NICE BNFC online).",
    publisher: "BMJ / Pharmaceutical Press / RCPCH (NICE)",
    edition: "цахим, сар бүр шинэчлэгддэг",
    year: 2026,
    url: "https://bnfc.nice.org.uk/",
    tier: "cite-only",
    reuse: {
      kind: "cite-only",
      note:
        "Зохиогчийн эрхтэй, эмхэтгэл нь хамгаалагдсан. ЗӨВХӨН зөрүү шийдэхэд " +
        "(хоёр эх сурвалж хоорондоо эсвэл одоогийн тоотой зөрөхөд) ганц утгыг " +
        "ишлэнэ. Хүснэгт, өгүүлбэр ХУУЛАХГҮЙ, системтэйгээр татахгүй.",
    },
    lastVerified: "2026-10-30",
    relevanceMn:
      "Хүүхдийн formulary-ийн хамгийн бүрэн эх сурвалж. Хэрэглэгчийн " +
      "шийдвэрээр (2026-10-30) зөвхөн tie-breaker — `conflictNote` болон " +
      "docs/sources/pending-decisions-2026-10.md-д ишлэнэ, ердийн «тоо " +
      "таарсан» баталгаажуулалтын хоёр эх сурвалжийн нэг болгож тоолохгүй.",
  },

  // ── ӨСӨЛТ, БЖИ, ЖИРЭМСНИЙ ХУГАЦАА (2026-12-17) ─────────────────────────────

  "who-mgrs-2006": {
    id: "who-mgrs-2006",
    citation:
      "WHO Multicentre Growth Reference Study Group. WHO Child Growth " +
      "Standards: Length/height-for-age, weight-for-age, weight-for-length, " +
      "weight-for-height and body mass index-for-age: Methods and development. " +
      "Geneva: WHO; 2006.",
    publisher: "World Health Organization",
    edition: "2006 (BMI-for-age 0–2, 2–5 нас; weight-for-age 0–5 нас — z-score хүснэгт)",
    year: 2006,
    url: "https://www.who.int/tools/child-growth-standards/standards/body-mass-index-for-age-bmi-for-age",
    tier: "open",
    reuse: { kind: "cc-by-nc-sa-3.0-igo" },
    lastVerified: "2026-12-17",
    relevanceMn:
      "0–60 сарын хүүхдийн БЖИ-насны LMS (L, M, S) хүснэгт, хүйсээр. " +
      "z-оноо, перцентилийг эндээс тооцно.",
  },

  "who-growthref-2007": {
    id: "who-growthref-2007",
    citation:
      "de Onis M, Onyango AW, Borghi E, Siyam A, Nishida C, Siekmann J. " +
      "Development of a WHO growth reference for school-aged children and " +
      "adolescents. Bull World Health Organ. 2007;85(9):660–667.",
    publisher: "World Health Organization",
    edition: "2007 (BMI-for-age 5–19 нас; weight-for-age 5–10 нас)",
    year: 2007,
    url: "https://www.who.int/tools/growth-reference-data-for-5to19-years/indicators/bmi-for-age",
    tier: "open",
    reuse: { kind: "cc-by-nc-sa-3.0-igo" },
    lastVerified: "2026-12-17",
    relevanceMn:
      "61–228 сарын хүүхэд, өсвөр насныхны БЖИ-насны LMS хүснэгт. " +
      "|z|>3 үед ДЭМБ-ын «restricted» тооцооллыг (computation.pdf) хэрэглэнэ.",
  },

  "who-obesity-factsheet-2026": {
    id: "who-obesity-factsheet-2026",
    citation: "World Health Organization. Obesity and overweight. Fact sheet. 2026.",
    publisher: "World Health Organization",
    edition: "2026-10-07",
    year: 2026,
    url: "https://www.who.int/news-room/fact-sheets/detail/obesity-and-overweight",
    tier: "open",
    reuse: { kind: "cite-only", note: "Ангиллын босгыг ишлэнэ, текст хуулахгүй." },
    lastVerified: "2026-12-17",
    relevanceMn:
      "Насанд хүрэгч: илүүдэл жин БЖИ ≥25, таргалалт ≥30. 5–19 нас: илүүдэл " +
      "жин >+1 SD, таргалалт >+2 SD. 5 хүртэл: илүүдэл жин >+2 SD, таргалалт >+3 SD.",
  },

  "who-trs-894-2000": {
    id: "who-trs-894-2000",
    citation:
      "World Health Organization. Obesity: preventing and managing the global " +
      "epidemic. Report of a WHO consultation. WHO Technical Report Series 894. " +
      "Geneva: WHO; 2000.",
    publisher: "World Health Organization",
    edition: "TRS 894",
    year: 2000,
    tier: "open",
    reuse: { kind: "cite-only", note: "Хүснэгтийн босгыг ишлэнэ." },
    lastVerified: "2026-12-17",
    relevanceMn:
      "Насанд хүрэгчдийн БЖИ-ийн ангилал (Table 2.1): <18.5 жингийн дутагдал, " +
      "18.5–24.9 хэвийн, 25–29.9 илүүдэл, 30–34.9 I, 35–39.9 II, ≥40 III зэрэг.",
  },

  "who-growth-training-c-2008": {
    id: "who-growth-training-c-2008",
    citation:
      "World Health Organization. Training Course on Child Growth Assessment. " +
      "Module C: Interpreting growth indicators. Geneva: WHO; 2008.",
    publisher: "World Health Organization",
    edition: "2008",
    year: 2008,
    tier: "open",
    reuse: { kind: "cite-only", note: "Ангиллын босгыг ишлэнэ." },
    lastVerified: "2026-12-17",
    relevanceMn:
      "0–5 насны БЖИ-насны тайлбар: >+3 таргалалт, >+2 илүүдэл жин, " +
      ">+1 илүүдэл жингийн эрсдэл, <−2 туралт, <−3 хүнд туралт.",
  },

  "intergrowth-crl-2014": {
    id: "intergrowth-crl-2014",
    citation:
      "Papageorghiou AT, Kennedy SH, Salomon LJ, et al. International standards " +
      "for early fetal size and pregnancy dating based on ultrasound measurement " +
      "of crown–rump length in the first trimester of pregnancy. Ultrasound " +
      "Obstet Gynecol. 2014;44(6):641–648.",
    publisher: "INTERGROWTH-21st / Wiley (open access)",
    edition: "2014",
    year: 2014,
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4286014/",
    tier: "open",
    reuse: { kind: "cc-by-4.0" },
    lastVerified: "2026-12-17",
    relevanceMn:
      "Эхний гурван сарын CRL-ээр жирэмсний хугацаа: " +
      "GA (хоног) = 40.9041 + 3.21585·√CRL + 0.348956·CRL, CRL 15–95 мм.",
  },

  "acog-co-700-2017": {
    id: "acog-co-700-2017",
    citation:
      "American College of Obstetricians and Gynecologists. Committee Opinion " +
      "No. 700: Methods for Estimating the Due Date. Obstet Gynecol. " +
      "2017;129:e150–4.",
    publisher: "ACOG",
    edition: "2017 (reaffirmed)",
    year: 2017,
    url: "https://www.acog.org/clinical/clinical-guidance/committee-opinion/articles/2017/05/methods-for-estimating-the-due-date",
    tier: "cite-only",
    reuse: { kind: "cite-only", note: "Дүрмийн босгыг ишлэнэ, текст хуулахгүй." },
    lastVerified: "2026-12-17",
    relevanceMn:
      "Төрөх хугацаа = СТС-ийн эхний өдрөөс 280 хоног. ЭХО ба СТС-ийн зөрүү " +
      "<9 7/хоног: >5 хоног, 9 0/7–13 6/7: >7 хоног бол ЭХО-гоор шинэчилнэ.",
  },

  "isuog-11-14wk-2023": {
    id: "isuog-11-14wk-2023",
    citation:
      "Bilardo CM, Chaoui R, Hyett JA, et al. ISUOG Practice Guidelines " +
      "(updated): performance of 11–14-week ultrasound scan. Ultrasound Obstet " +
      "Gynecol. 2023;61:127–143.",
    publisher: "ISUOG / Wiley",
    edition: "2023",
    year: 2023,
    tier: "cite-only",
    reuse: { kind: "cite-only", note: "Зөвлөмжийг ишлэнэ." },
    lastVerified: "2026-12-17",
    relevanceMn:
      "Хугацааг 45–84 мм CRL-ээр тогтооно; олон улсын prescriptive хүснэгт " +
      "(INTERGROWTH-21st) хэрэглэхийг зөвлөнө. IVF жирэмслэлтэд хамаарахгүй.",
  },

  "mn-moh-a292-2024": {
    id: "mn-moh-a292-2024",
    citation:
      "Эрүүл мэндийн сайдын 2024 оны 06 дугаар сарын 24-ний өдрийн А/292 тушаал, " +
      "2-р хавсралт: Жирэмсэн үед үзүүлэх тусламж, үйлчилгээ, хяналтын товлол.",
    publisher: "Эрүүл мэндийн яам",
    edition: "2024 (А/318-ыг орлосон)",
    year: 2024,
    url: "https://moh.gov.mn/uploads/files/0237e6f31c7d3277ebf41a0bb469ee3d614f394a.pdf",
    tier: "regulatory-mn",
    reuse: {
      kind: "public-domain-mn-law",
      note: "ЭМС-ын тушаал. Хүснэгтийг товчилж, байршлыг ишлэнэ.",
    },
    lastVerified: "2026-12-17",
    relevanceMn:
      "Хэвийн жирэмсний 8 үзлэг (≤10, 20, 24, 28, 32, 36, 38, 39–40 7/х), үзлэг тус бүрийн " +
      "үзлэг, шинжилгээ. Скан PDF (текст давхаргагүй) — хуудсыг нүдээр уншиж шалгасан.",
  },

  "who-gho-underweight": {
    id: "who-gho-underweight",
    citation:
      "World Health Organization. Global Health Observatory, Indicator Metadata " +
      "Registry: Child malnutrition: Underweight among children under 5 years of age.",
    publisher: "World Health Organization",
    edition: "GHO indicator 27",
    year: 2026,
    url: "https://www.who.int/data/gho/indicator-metadata-registry/imr-details/27",
    tier: "open",
    reuse: { kind: "cite-only", note: "Тодорхойлолтын босгыг ишлэнэ." },
    lastVerified: "2026-12-17",
    relevanceMn: "0–5 нас: жин-насны z < −2 бол жингийн дутагдал (underweight).",
  },

  "who-emro-growth-monitoring-2023": {
    id: "who-emro-growth-monitoring-2023",
    citation:
      "Cheikh Ismail L, Al-Jawaldeh A, Al Dhaheri AS. Child growth monitoring: " +
      "a technical guide for healthcare professionals. WHO Regional Office for " +
      "the Eastern Mediterranean; 2023.",
    publisher: "WHO Regional Office for the Eastern Mediterranean",
    edition: "2023",
    year: 2023,
    url: "https://www.emro.who.int/nutrition/resources/child-growth-standards.html",
    tier: "open",
    reuse: { kind: "cite-only", note: "Ангиллын хүснэгтийг ишлэнэ." },
    lastVerified: "2026-12-17",
    relevanceMn:
      "0–5 насны өсөлтийн асуудлын хүснэгт: жин-нас < −2 жингийн дутагдал, " +
      "< −3 хүнд дутагдал; +1-ээс дээш бол БЖИ-насаар үнэлэхийг зөвлөнө.",
  },
};
