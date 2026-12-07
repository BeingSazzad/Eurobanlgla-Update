import type { Metadata } from "next";
import GalleryPageView from "@/components/web-pages/gallery/GalleryPageView";

export const metadata: Metadata = {
  title: "Gallery | Euro Bangla Travels",
  description: "Photos from our Paris agency and the places we fly to.",
};

export default function GalleryPage() {
  return <GalleryPageView />;
}
