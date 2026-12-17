"use client";

import type { ReactNode } from "react";
import { useIsDesktop } from "@/components/use-media-query";
import ScreenTopBar from "./ScreenTopBar";
import ToolBreadcrumb from "./ToolBreadcrumb";
import { DeskHero, MobileHero, type HeroData } from "./ToolHero";

interface Props {
  readonly title: string;
  readonly hero: HeroData;
  /** Hero-ийн дээрх жижиг мөр (mobile) — өвчтөний мөрийн оронд. */
  readonly caption: ReactNode;
  readonly form: ReactNode;
  readonly results: ReactNode;
}

const HERO_BG = "bg-[linear-gradient(to_bottom,var(--hero-top)_-56px,var(--hero-bottom))]";
const DESK_BG = "from-hero-top to-hero-bottom absolute inset-x-0 -top-[65px] -z-10 h-[420px] bg-linear-to-b";

const Caption = ({ children }: { readonly children: ReactNode }) => (
  <p className="text-muted-foreground text-[13px]/[17px] font-medium">{children}</p>
);

function Mobile(props: Props) {
  return (
    <main className="flex flex-1 flex-col print:hidden">
      <div className={`${HERO_BG} pb-[68px]`}>
        <ScreenTopBar title={props.title} />
        <MobileHero patientLine={<Caption>{props.caption}</Caption>} hero={props.hero} />
      </div>
      <div className="bg-sheet -mt-10 flex flex-1 flex-col gap-4 rounded-t-[32px] px-4 pt-6 pb-9">
        {props.form}
        {props.results}
      </div>
    </main>
  );
}

function Desktop(props: Props) {
  return (
    <div className="relative isolate flex-1 print:hidden">
      <div aria-hidden className={DESK_BG} />
      <main className="mx-auto flex w-full max-w-[1152px] flex-col gap-4 px-4 pt-8 pb-10 xl:px-0">
        <ToolBreadcrumb title={props.title} />
        <DeskHero hero={props.hero} />
        <div className="grid grid-cols-[minmax(0,5fr)_minmax(0,7fr)] items-start gap-4">
          <div className="flex flex-col gap-4">{props.form}</div>
          <div className="flex flex-col gap-4">{props.results}</div>
        </div>
      </main>
    </div>
  );
}

/**
 * Өвчтөний бүртгэлээс хамааралгүй хэрэгслийн бүрхүүл (БЖИ, жирэмсний хугацаа):
 * ToolScreen-тэй ижил hero + sheet, харин өвчтөний багана, мөргүй — оролт өөрийнх.
 */
export default function StandaloneScreen(props: Props) {
  return useIsDesktop() ? <Desktop {...props} /> : <Mobile {...props} />;
}
