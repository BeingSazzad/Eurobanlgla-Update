"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { ChevronLeft, ChevronRight, Images, X } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import { GALLERY_CATEGORIES, GALLERY_PHOTOS } from "@/data/site";

const PER_PAGE = 16; // four rows of four on desktop
const TABS = ["All", ...GALLERY_CATEGORIES] as const;
const PAGE =
  "btn btn-icon btn-outline";
const ROUND =
  "absolute btn btn-icon btn-ghost";

/** Photographs only, filtered by topic and paged, so the page never turns into an endless feed. */
export default function GalleryPageView() {
  const [open, setOpen] = useState<number | null>(null);
  const [tab, setTab] = useState<(typeof TABS)[number]>("All");
  const [page, setPage] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);

  const photos = tab === "All" ? GALLERY_PHOTOS : GALLERY_PHOTOS.filter((p) => p.category === tab);
  const pages = Math.ceil(photos.length / PER_PAGE);
  const first = page * PER_PAGE;
  // The viewer walks the whole filtered set, across pages.
  const step = (by: number) => setOpen((i) => (i === null ? i : (i + by + photos.length) % photos.length));

  // The native dialog brings Escape, focus trapping and focus return with it.
  useEffect(() => {
    if (open !== null && !dialog.current?.open) dialog.current?.showModal();
  }, [open]);

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  };

  return (
    <div className="mx-auto max-w-[1304px] px-4 pb-footer pt-10 lg:pt-14 sm:px-6 lg:px-8">
      {/* Same opening as the Contact and FAQ pages: label, title, one line */}
      <SectionHeader
        heading="h1"
        eyebrow="Gallery"
        icon={Images}
        title="Meet our team"
        subtitle="Photos from our Paris office and our team outings."
      />

      {/* Plain text tabs with a blue underline: quiet enough not to compete with the photos */}
      <div role="group" aria-label="Filter photos" className="mt-8 flex justify-center">
        <div className="flex gap-8 border-b border-[#e2ecf8] sm:gap-10">
          {TABS.map((name) => {
            const active = tab === name;
            return (
              <button
                key={name}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setTab(name);
                  setPage(0);
                }}
                className={`-mb-px min-h-11 cursor-pointer whitespace-nowrap border-b-2 px-1 text-[16px] font-semibold transition-colors ${
                  active ? "border-[#0066cc] text-[#0b2859]" : "border-transparent text-[#52647a] hover:text-[#0b2859]"
                }`}
              >
                {name}
              </button>
            );
          })}
        </div>
      </div>

      <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {photos.slice(first, first + PER_PAGE).map((photo, i) => (
          <li key={photo.id}>
            <button
              type="button"
              onClick={() => setOpen(first + i)}
              aria-label={`Enlarge: ${photo.alt}`}
              className="group block aspect-[4/3] w-full cursor-zoom-in overflow-hidden rounded-2xl skeleton"
            >
              <img
                src={photo.src}
                alt=""
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-105"
              />
            </button>
          </li>
        ))}
      </ul>

      {pages > 1 && (
        <nav aria-label="Gallery pages" className="mt-10 flex items-center justify-center gap-2">
          <button type="button" aria-label="Previous page" disabled={page === 0} onClick={() => setPage(page - 1)} className={PAGE}>
            <ChevronLeft aria-hidden="true" className="h-5 w-5" />
          </button>
          {Array.from({ length: pages }, (_, n) => (
            <button
              key={n}
              type="button"
              aria-current={n === page ? "page" : undefined}
              onClick={() => setPage(n)}
              className={`btn btn-icon ${n === page ? "btn-navy" : "btn-outline"}`}
            >
              {n + 1}
            </button>
          ))}
          <button type="button" aria-label="Next page" disabled={page === pages - 1} onClick={() => setPage(page + 1)} className={PAGE}>
            <ChevronRight aria-hidden="true" className="h-5 w-5" />
          </button>
        </nav>
      )}

      <dialog
        ref={dialog}
        aria-label="Photo viewer"
        onClose={() => setOpen(null)}
        onKeyDown={onKeyDown}
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-[#050c1a]/95 p-0 backdrop:bg-transparent open:flex open:items-center open:justify-center"
      >
        {open !== null && (
          <>
            <img
              src={photos[open].src}
              alt={photos[open].alt}
              className="max-h-[86dvh] max-w-[92vw] rounded-lg object-contain"
            />
            <button type="button" aria-label="Close" onClick={() => dialog.current?.close()} className={`${ROUND} right-4 top-4`}>
              <X aria-hidden="true" className="h-5 w-5" />
            </button>
            <button type="button" aria-label="Previous photo" onClick={() => step(-1)} className={`${ROUND} bottom-4 left-1/2 -translate-x-14`}>
              <ChevronLeft aria-hidden="true" className="h-5 w-5" />
            </button>
            <button type="button" aria-label="Next photo" onClick={() => step(1)} className={`${ROUND} bottom-4 left-1/2 translate-x-3`}>
              <ChevronRight aria-hidden="true" className="h-5 w-5" />
            </button>
          </>
        )}
      </dialog>
    </div>
  );
}
