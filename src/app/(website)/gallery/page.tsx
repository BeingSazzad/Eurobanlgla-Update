import type { Metadata } from "next";
import GalleryPageView from "@/components/web-pages/gallery/GalleryPageView";

export const metadata: Metadata = {
  title: "Gallery | Euro Bangla Travels",
  description:
    "Photos from Euro Bangla Travels in Paris — meet our advisors, explore our Rue Louis Blanc agency, and see the destinations we serve.",
};

export default function GalleryPage() {
  return <GalleryPageView />;
}
