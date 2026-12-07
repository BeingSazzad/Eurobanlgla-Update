"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { GALLERY_PHOTOS } from "@/Mockdata";

const COUNT = GALLERY_PHOTOS.length;
const ROUND =
  "absolute flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/25 focus-visible:outline-[#7dd3fc]";

/** Photographs only: a masonry wall, each one opening full screen. */
export default function GalleryPageView() {
  const [open, setOpen] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const step = (by: number) => setOpen((i) => (i === null ? i : (i + by + COUNT) % COUNT));

  // The native dialog brings Escape, focus trapping and focus return with it.
  useEffect(() => {
    if (open !== null && !dialog.current?.open) dialog.current?.showModal();
  }, [open]);

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  };

  return (
    <div className="mx-auto max-w-[1304px] px-4 pb-28 pt-14 sm:px-6 lg:px-8">
      <h1 className="type-h1 font-display font-bold text-[#091c3a]">
        Gallery
      </h1>

      <ul className="mt-8 columns-2 gap-3 sm:gap-4 lg:columns-3">
        {GALLERY_PHOTOS.map((photo, i) => (
          <li key={photo.id} className="mb-3 break-inside-avoid sm:mb-4">
            <button
              type="button"
              onClick={() => setOpen(i)}
              aria-label={`Enlarge: ${photo.alt}`}
              className="group block w-full cursor-zoom-in overflow-hidden rounded-2xl bg-[#f4f8fc]"
            >
              <img
                src={photo.src}
                alt=""
                width={photo.width}
                height={photo.height}
                loading="lazy"
                className="h-auto w-full transition-transform duration-500 ease-out motion-safe:group-hover:scale-105"
              />
            </button>
          </li>
        ))}
      </ul>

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
              src={GALLERY_PHOTOS[open].src}
              alt={GALLERY_PHOTOS[open].alt}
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
