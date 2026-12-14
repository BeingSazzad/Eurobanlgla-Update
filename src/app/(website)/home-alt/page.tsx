import type { Metadata } from "next";
import AntdProvider from "@/components/ui/AntdProvider";
import AgencyJsonLd from "@/components/web-pages/home/AgencyJsonLd";
import HeroSection from "@/components/web-pages/home-alt/HeroSection";
import ExclusivesSection from "@/components/web-pages/home/ExclusivesSection";
import AirlinesMarqueeSection from "@/components/web-pages/home/AirlinesMarqueeSection";
import SpecialistSection from "@/components/web-pages/home/SpecialistSection";
import PackagesSection from "@/components/web-pages/home/PackagesSection";
import DestinationsMapSection from "@/components/web-pages/home/DestinationsMapSection";
import DestinationGuidesSection from "@/components/web-pages/home/DestinationGuidesSection";
import FormalitiesSection from "@/components/web-pages/home/FormalitiesSection";
import StatsSection from "@/components/web-pages/home/StatsSection";
import ContactSection from "@/components/web-pages/home/ContactSection";
import FaqSection from "@/components/web-pages/home/FaqSection";

export const metadata: Metadata = {
  title: "Home (Alternative) — Euro Bangla Travel",
  robots: { index: false, follow: false },
};

export default function HomeAltPage() {
  return (
    <AntdProvider>
      <AgencyJsonLd />
      <HeroSection />
      <PackagesSection />
      <StatsSection />
      <DestinationGuidesSection />
      <DestinationsMapSection />
      <FormalitiesSection />
      <AirlinesMarqueeSection />
      <ExclusivesSection />
      <SpecialistSection />
      <FaqSection />
      <ContactSection />
    </AntdProvider>
  );
}
