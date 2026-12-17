import type { Metadata } from "next";
import GuidelinesPage from "@/components/guidelines/GuidelinesPage";
import { pageMeta } from "@/lib/page-meta";

export const metadata: Metadata = {
  ...pageMeta("/guidelines"),
  title: "Эмнэлзүйн заавраас хайх",
  description:
    "Эрүүл мэндийн сайдын тушаалаар баталсан эмнэлзүйн зааврын текстээс хайж, тушаалын дугаар, хуудасны дугаартай ишлэлийг харуулна.",
};

export default function Page() {
  return <GuidelinesPage />;
}
