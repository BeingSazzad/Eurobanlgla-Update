import React from "react";
import HeroSection from "@/components/web-pages/home/HeroSection";
import AgenciesSection from "@/components/web-pages/home/AgenciesSection";
import ExclusivesSection from "@/components/web-pages/home/ExclusivesSection";
import CommunitySection from "@/components/web-pages/home/CommunitySection";
import AirlinesMarqueeSection from "@/components/web-pages/home/AirlinesMarqueeSection";
import SpecialistSection from "@/components/web-pages/home/SpecialistSection";
import PackagesSection from "@/components/web-pages/home/PackagesSection";
import DestinationsMapSection from "@/components/web-pages/home/DestinationsMapSection";
import DestinationGuidesSection from "@/components/web-pages/home/DestinationGuidesSection";
import FlightDividerSection from "@/components/web-pages/home/FlightDividerSection";
import FormalitiesSection from "@/components/web-pages/home/FormalitiesSection";
import StatsSection from "@/components/web-pages/home/StatsSection";
import ValuesSection from "@/components/web-pages/home/ValuesSection";
import ContactSection from "@/components/web-pages/home/ContactSection";
import FaqSection from "@/components/web-pages/home/FaqSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AgenciesSection />
      <ExclusivesSection />
      <CommunitySection />
      <AirlinesMarqueeSection />
      <SpecialistSection />
      <PackagesSection />
      <DestinationsMapSection />
      <DestinationGuidesSection />
      <FlightDividerSection />
      <FormalitiesSection />
      <StatsSection />
      <ValuesSection />
      <ContactSection />
      <FaqSection />
    </>
  );
}
