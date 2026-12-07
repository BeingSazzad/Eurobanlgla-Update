import Link from "next/link";
import { ArrowRight, Images } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import { GALLERY_PHOTOS } from "@/Mockdata";

const FEATURED_PHOTOS = GALLERY_PHOTOS.filter((photo) => photo.featuredOnHome);

export default function GallerySection() {
  return (
    <section id="gallery" className="relative bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1304px] px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="Gallery" icon={Images} title="Inside our Paris agency" />

        <ul className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
          {FEATURED_PHOTOS.map((photo) => (
            <li key={photo.id} className="overflow-hidden rounded-2xl bg-[#f4f8fc]">
              <Link href="/gallery" className="group block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0066cc]">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className="aspect-[3/2] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex justify-center">
          <Link
            href="/gallery"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#d4e4f7] bg-[#f4f8fc] px-6 py-2.5 text-[14px] font-semibold text-[#0f3f8a] transition-colors duration-200 hover:border-[#0066cc] hover:bg-[#0066cc] hover:text-white"
          >
            <span>View full gallery</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
