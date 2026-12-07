import type { Metadata } from "next";
import ContactSection from "@/components/web-pages/home/ContactSection";

export const metadata: Metadata = {
  title: "Contact us | Euro Bangla Travels",
  description: "Call, WhatsApp or send a message to Euro Bangla Travels, 65 Rue Louis Blanc, Paris.",
};

export default function ContactPage() {
  return (
    <div className="pb-8">
      <ContactSection heading="h1" />
    </div>
  );
}
