"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { LucideIcon } from "lucide-react";
import { isActive } from "@/components/nav/active-route";
import { ROUTES, type CalculatorRoute } from "@/components/nav/routes";
import { cn } from "@/lib/utils";

interface Props {
  /** Desktop зүүн картанд бүлэглэсэн, одоогийн тооцоолуурыг тодруулна. */
  readonly compact?: boolean;
}

type Tone = "plain" | "compact" | "current";

const TILE: Record<Tone, string> = {
  plain: "bg-card/60 size-14 rounded-2xl backdrop-blur-md",
  compact: "bg-muted size-12 rounded-xl",
  current: "bg-tile text-tile-foreground size-12 rounded-xl border-transparent",
};

const ICON: Record<Tone, string> = { plain: "size-6", compact: "size-5", current: "size-5" };
const LABEL: Record<Tone, string> = { plain: "text-xs", compact: "text-[11px]", current: "text-[11px]" };

const toneOf = (compact: boolean, current: boolean): Tone => {
  if (!compact) return "plain";
  return current ? "current" : "compact";
};

interface TileProps {
  readonly href: string;
  readonly label: string;
  readonly icon: LucideIcon;
  readonly tone: Tone;
  /** Яаралтай тусламжийн tile — заавар үүнийг тодруулна (Figma tour-*-4). */
  readonly tour?: string;
}

const Tile = ({ href, label, icon: Icon, tone, tour }: TileProps) => (
  <Link href={href} data-tour={tour} aria-current={tone === "current" ? "page" : undefined} className="flex flex-col items-center gap-2 text-center">
    <span className={cn("grid place-items-center border", TILE[tone])}>
      <Icon aria-hidden className={ICON[tone]} />
    </span>
    <span className={cn("leading-tight font-medium", LABEL[tone])}>{label}</span>
  </Link>
);

const Tiles = ({ routes, compact }: { readonly routes: readonly CalculatorRoute[]; readonly compact: boolean }) => {
  const pathname = usePathname();
  return routes.map((route) => (
    <Tile
      key={route.href}
      href={route.href}
      icon={route.icon}
      label={route.shortMn}
      tone={toneOf(compact, isActive(pathname, route.href))}
      tour={route.href === "/emergency" ? "emergency" : undefined}
    />
  ));
};

const WITH_PATIENT = ROUTES.filter((route) => route.usesPatient);
const STANDALONE = ROUTES.filter((route) => !route.usesPatient);

const Group = ({ title, routes }: { readonly title: string; readonly routes: readonly CalculatorRoute[] }) => (
  <div className="space-y-2">
    <p className="text-muted-foreground text-xs">{title}</p>
    <div className="grid grid-cols-4 gap-2"><Tiles routes={routes} compact /></div>
  </div>
);

/** Desktop: хоёр бүлэг — аль хэрэгсэл өвчтөний жинг уншдаг нь харагдана. */
const Grouped = () => (
  <nav data-tour="tools" aria-label="Тооцоолуурууд" className="space-y-4">
    <Group title="Энэ өвчтөний жин, насаар" routes={WITH_PATIENT} />
    <Group title="Тусдаа оролттой" routes={STANDALONE} />
  </nav>
);

/** Mobile: нэг мөр, хажуу тийш гүйлгэнэ — тун эхний дэлгэцээс доош түлхэгдэхгүй. */
const Strip = () => (
  <nav data-tour="tools" aria-label="Тооцоолуурууд" className="-mx-4 flex gap-1 overflow-x-auto px-4 [scrollbar-width:none] *:w-[78px] *:shrink-0 sm:-mx-6 sm:px-6">
    <Tiles routes={ROUTES} compact={false} />
  </nav>
);

/** Тооцоолуурууд `lib/calculators/registry.ts`-ээс. */
export default function QuickTiles({ compact = false }: Props) {
  return compact ? <Grouped /> : <Strip />;
}
