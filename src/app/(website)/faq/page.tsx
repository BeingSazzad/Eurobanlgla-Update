import type { Metadata } from "next";
import FaqSection from "@/components/web-pages/home/FaqSection";

export const metadata: Metadata = {
  title: "Frequently asked questions",
  description: "Answers to common questions about booking, payment and travel documents from Euro Bangla Travel, a travel agency in Paris since 2012.",
};

export default function FaqPage() {
  return (
    <div className="min-h-[70vh] bg-[#f4f8fc] pb-8">
      <FaqSection heading="h1" />
    </div>
  );
}
