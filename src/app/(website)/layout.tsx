import React from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CookieConsent from "@/components/layout/CookieConsent";
import BackToTop from "@/components/layout/BackToTop";

export default function WebsiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div id="top" className="relative min-h-screen flex flex-col bg-white">
      <Header />
      <main className="flex-1 pt-16 sm:pt-[76px]">
        <CookieConsent />
        {children}
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
