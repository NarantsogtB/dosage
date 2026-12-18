"use client";

import { usePathname, useRouter } from "next/navigation";
import { addDrugToActive } from "@/components/calculator/use-selected-drugs";
import { isActive } from "@/components/nav/active-route";
import { useIsDesktop } from "@/components/use-media-query";

/** Desktop: дэлгэрэнгүй рүү; mobile: `/dose` (аль хэдийн тэнд бол үгүй). */
const destinationOf = (desktop: boolean, onDose: boolean, id: string): string | undefined => {
  if (desktop) return `/dose/${id}`;
  return onDose ? undefined : "/dose";
};

/** Эм сонгох НЭГ зам (хайлт, «Сүүлд хэрэглэсэн эм»): одоогийн өвчтөнд нэмнэ, өвчтөнийг хэзээ ч солихгүй. */
export const usePickDrug = () => {
  const router = useRouter();
  const desktop = useIsDesktop();
  const onDose = isActive(usePathname(), "/dose");
  return (id: string, indication?: string): void => {
    addDrugToActive(id, indication);
    const to = destinationOf(desktop, onDose, id);
    if (to) router.push(to);
  };
};
