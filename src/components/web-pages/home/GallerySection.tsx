import { Images } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import { ASSETS } from "@/Mockdata";

const PHOTOS = [
  { src: ASSETS.specialistPhoto, alt: "Advisors around the desk at the Paris agency" },
  { src: ASSETS.formalitiesPhoto, alt: "The Euro Bangla Travels team in Bangladesh jerseys" },
  { src: ASSETS.parisAgencyPhoto, alt: "The Euro Bangla Travels team in blue uniforms" },
];

export default function GallerySection() {
  return (
    <section id="gallery" className="relative bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1304px] px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="Gallery" icon={Images} title="Inside our Paris agency" />

        <ul className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
          {PHOTOS.map((photo) => (
            <li key={photo.src} className="overflow-hidden rounded-2xl bg-[#f4f8fc]">
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                className="aspect-[3/2] w-full object-cover"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
