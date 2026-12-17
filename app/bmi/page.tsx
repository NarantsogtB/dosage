import type { Metadata } from "next";
import BmiPage from "@/components/bmi/BmiPage";
import { pageMeta } from "@/lib/page-meta";

export const metadata: Metadata = {
  ...pageMeta("/bmi"),
  title: "Биеийн жингийн индекс (БЖИ)",
  description:
    "Насанд хүрэгчийн БЖИ-ийн ангилал, 0–19 насны хүүхдийн БЖИ-насны z-оноо ба перцентиль — ДЭМБ-ын өсөлтийн стандартаар.",
};

export default function Page() {
  return <BmiPage />;
}
