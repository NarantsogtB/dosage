import type { Metadata } from "next";
import PregnancyPage from "@/components/pregnancy/PregnancyPage";
import { pageMeta } from "@/lib/page-meta";

export const metadata: Metadata = {
  ...pageMeta("/pregnancy"),
  title: "Жирэмсний хугацаа ба төрөх хугацаа",
  description:
    "Сүүлийн сарын тэмдгээр (280 хоног) болон эхний 3 сарын ЭХО-гийн CRL-ээр (INTERGROWTH-21st) жирэмсний хугацаа, төрөх хугацааг тооцоолно.",
};

export default function Page() {
  return <PregnancyPage />;
}
