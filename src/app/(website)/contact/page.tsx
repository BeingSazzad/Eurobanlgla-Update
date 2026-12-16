import type { Metadata } from "next";
import AntdProvider from "@/components/ui/AntdProvider";
import ContactSection from "@/components/web-pages/home/ContactSection";

export const metadata: Metadata = {
  title: "Contact us",
  description: "Call, WhatsApp or message Euro Bangla Travel at 65 Rue Louis Blanc, 75010 Paris. Open daily from 10 AM to 9 PM (Paris time).",
};

export default function ContactPage() {
  return (
    <div className="pb-8">
      {/* The contact form uses antd's Select */}
      <AntdProvider>
        <ContactSection heading="h1" />
      </AntdProvider>
    </div>
  );
}
