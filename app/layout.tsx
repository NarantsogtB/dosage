import type { Metadata, Viewport } from "next";
import { Onest } from "next/font/google";
import "./globals.css";
import BottomNav from "@/components/nav/BottomNav";
import SiteHeader from "@/components/nav/SiteHeader";
import {
  SITE_DESCRIPTION_MN,
  SITE_NAME,
  SITE_TAGLINE_MN,
  SITE_URL,
} from "@/lib/site";
import ThemeProvider from "@/components/theme/ThemeProvider";
import SearchOverlayHost from "@/components/search/SearchOverlayHost";
import ServiceWorkerUpdate from "@/components/pwa/ServiceWorkerUpdate";
import { Toaster } from "@/components/ui/sonner";
import PaletteScript from "@/components/theme/PaletteScript";

/**
 * Onest — V4 (2026-11-04). Кирилл үсэгт зориулж зурсан геометр-хүмүүнлэг
 * бичиглэл, variable font. Source Sans 3-аас солив: V4 dark загвар Onest-оор
 * зурагдсан (Figma node 119:22).
 *
 * Тоог баганаар жигдрүүлэх шаардлага хэвээр — `tabular-nums`-аар
 * (globals.css → .num). Variable font тул weight заахгүй.
 */
const sans = Onest({
  variable: "--font-sans",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

const TITLE = `${SITE_NAME} — ${SITE_TAGLINE_MN}`;

/**
 * `metadataBase` нь ЗААВАЛ хэрэгтэй: үүнгүйгээр og:image харьцангуй
 * замтай гарч, Facebook дээр урьдчилан харах зураг эвдэрнэ. Сошиал
 * нь энэ бүтээгдэхүүний хамгийн үр дүнтэй суваг тул энэ нь жижиг
 * алдаа биш.
 *
 * og:image өөрөө `app/opengraph-image.png`-ээс автоматаар холбогдоно.
 */
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: TITLE, template: `%s · ${SITE_NAME}` },
  description: SITE_DESCRIPTION_MN,
  applicationName: SITE_NAME,
  /*
   * canonical болон og:url-ыг ЭНД БИЧИХГҮЙ — хуудас бүр өөрийнхөө
   * хаягийг зарлана. Учрыг lib/page-meta.ts-ээс үз.
   */
  openGraph: {
    type: "website",
    locale: "mn_MN",
    siteName: SITE_NAME,
    title: TITLE,
    description: SITE_DESCRIPTION_MN,
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: SITE_DESCRIPTION_MN,
  },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
};

/**
 * Хөтчийн UI-ийн өнгө (Android Chrome-ийн хаягийн мөр, iOS PWA).
 *
 * Номин БИШ, толгойн дэвсгэрийн өнгө: хаягийн мөр толгойтойгоо
 * үргэлжилж харагдана. Гэрэл, харанхуй хоёрт өөр утга — эсрэг
 * тохиолдолд харанхуй горимд цагаан судал гялсхийнэ.
 */
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#05070d" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    /*
     * `suppressHydrationWarning` — next-themes нь `<html>`-д классыг
     * скриптээр тавьдаг тул сервер, клиентийн эхний markup зөрнө. Энэ
     * бол хүлээгдэж буй зөрүү; өөр ямар ч зөрүүг далдлахгүй.
     */
    <html
      lang="mn"
      suppressHydrationWarning
      className={`${sans.variable} h-full antialiased`}
    >
      <head>
        <PaletteScript />
      </head>
      <body className="flex min-h-full flex-col">
        <ThemeProvider>
          <SiteHeader />
          {children}
          <BottomNav />
          <SearchOverlayHost />
          {/* Mobile-д доод навигац + action bar-аас дээш. */}
          <Toaster
            position="bottom-center"
            duration={2400}
            mobileOffset={{ bottom: "calc(9.5rem + env(safe-area-inset-bottom))" }}
          />
          <ServiceWorkerUpdate />
        </ThemeProvider>
      </body>
    </html>
  );
}
