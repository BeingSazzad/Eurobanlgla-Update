import React from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FloatingFacebookButton from "@/components/layout/FloatingFacebookButton";
import CookieConsent from "@/components/layout/CookieConsent";
import DestinationGuideModal from "@/components/shared/DestinationGuideModal";
import LegalNoticeModal from "@/components/shared/LegalNoticeModal";

export default function WebsiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div id="top" className="relative min-h-screen flex flex-col bg-white">
      <Header />
      <main className="flex-1 pt-[76px]">{children}</main>
      <Footer />
      <FloatingFacebookButton />
      <DestinationGuideModal />
      <LegalNoticeModal />
      <CookieConsent />
    </div>
  );
}
