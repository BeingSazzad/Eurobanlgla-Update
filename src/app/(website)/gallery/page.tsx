import type { Metadata } from "next";
import GalleryPageView from "@/components/web-pages/gallery/GalleryPageView";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Meet the people behind Euro Bangla Travel: photos of our team in Paris, at work in the agency and on team outings.",
};

export default function GalleryPage() {
  return <GalleryPageView />;
}
