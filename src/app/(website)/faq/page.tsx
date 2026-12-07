import type { Metadata } from "next";
import FaqSection from "@/components/web-pages/home/FaqSection";

export const metadata: Metadata = {
  title: "Frequently asked questions | Euro Bangla Travels",
  description: "Answers about booking, payment and travel documents.",
};

export default function FaqPage() {
  return (
    <div className="min-h-[70vh] bg-[#f4f8fc] pb-8">
      <FaqSection heading="h1" />
    </div>
  );
}
