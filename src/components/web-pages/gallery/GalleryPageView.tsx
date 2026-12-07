"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Images,
  MapPin,
  Phone,
  X,
} from "lucide-react";
import {
  GALLERY_PHOTOS,
  type GalleryCategory,
  type GalleryPhoto,
} from "@/Mockdata";

const CATEGORIES: ("All" | GalleryCategory)[] = [
  "All",
  "Paris Agency",
  "Our Team",
  "Destinations & Visas",
];

export default function GalleryPageView() {
  const [activeCategory, setActiveCategory] = useState<"All" | GalleryCategory>("All");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const filteredPhotos = useMemo(() => {
    if (activeCategory === "All") return GALLERY_PHOTOS;
    return GALLERY_PHOTOS.filter((photo) => photo.category === activeCategory);
  }, [activeCategory]);

  const selectedIndex = useMemo(() => {
    if (!selectedId) return -1;
    return filteredPhotos.findIndex((photo) => photo.id === selectedId);
  }, [filteredPhotos, selectedId]);

  const selectedPhoto: GalleryPhoto | null =
    selectedIndex >= 0 ? filteredPhotos[selectedIndex] : null;

  const showPrev = useCallback(() => {
    if (filteredPhotos.length === 0 || selectedIndex < 0) return;
    const prevIdx = (selectedIndex - 1 + filteredPhotos.length) % filteredPhotos.length;
    setSelectedId(filteredPhotos[prevIdx].id);
  }, [filteredPhotos, selectedIndex]);

  const showNext = useCallback(() => {
    if (filteredPhotos.length === 0 || selectedIndex < 0) return;
    const nextIdx = (selectedIndex + 1) % filteredPhotos.length;
    setSelectedId(filteredPhotos[nextIdx].id);
  }, [filteredPhotos, selectedIndex]);

  useEffect(() => {
    if (!selectedPhoto) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedId(null);
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedPhoto, showPrev, showNext]);

  const countFor = (category: "All" | GalleryCategory) =>
    category === "All"
      ? GALLERY_PHOTOS.length
      : GALLERY_PHOTOS.filter((p) => p.category === category).length;

  return (
    <div className="bg-white">
      {/* Page Header */}
      <section
        className="relative overflow-hidden py-14 text-white sm:py-20"
        style={{
          backgroundImage:
            "radial-gradient(circle 420px at 88% 18%, rgba(125, 211, 252, 0.22), transparent 70%), linear-gradient(135deg, #0b2859 0%, #0f3f8a 52%, #0066cc 100%)",
        }}
      >
        <div className="relative mx-auto max-w-[1304px] px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-6">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#bae6fd] transition-colors hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Home</span>
            </Link>
          </nav>

          <span className="inline-flex items-center gap-2 rounded-md border border-white/20 bg-white/10 px-3 py-1.5 text-[13px] font-semibold uppercase tracking-[0.12em] text-white">
            <Images className="h-4 w-4 text-[#7dd3fc]" aria-hidden="true" />
            <span>Photo Gallery</span>
          </span>

          <h1 className="mt-4 max-w-[720px] font-display text-[32px] font-bold leading-[1.15] tracking-tight sm:text-[44px]">
            Inside Euro Bangla Travels
          </h1>
          <p className="mt-3 max-w-[640px] text-[16px] leading-relaxed text-white/85 sm:text-[17px]">
            Meet our Paris advisors, step inside our Rue Louis Blanc agency, and explore the
            destinations and travel support we provide every day.
          </p>
        </div>
      </section>

      {/* Filter Tabs + Gallery Grid */}
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1304px] px-4 sm:px-6 lg:px-8">
          <div
            role="tablist"
            aria-label="Filter gallery photos by category"
            className="flex flex-wrap items-center gap-2.5"
          >
            {CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={`inline-flex min-h-[42px] items-center gap-2 rounded-full px-4 py-2 text-[14px] font-semibold transition-colors duration-200 ${
                    active
                      ? "bg-[#0f3f8a] text-white shadow-card"
                      : "border border-[#d4e4f7] bg-[#f4f8fc] text-[#091c3a] hover:border-[#0066cc] hover:text-[#0066cc]"
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[12px] font-bold ${
                      active ? "bg-white/20 text-white" : "bg-white text-[#0f3f8a]"
                    }`}
                  >
                    {countFor(category)}
                  </span>
                </button>
              );
            })}
          </div>

          <ul className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredPhotos.map((photo) => (
              <li
                key={photo.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#e3edf7] bg-white shadow-sm transition-shadow duration-200 hover:shadow-panel"
              >
                <button
                  type="button"
                  onClick={() => setSelectedId(photo.id)}
                  className="relative block w-full overflow-hidden bg-[#f4f8fc] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0066cc]"
                  aria-label={`View larger photo: ${photo.title}`}
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    className="aspect-[3/2] w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-[#091c3a]/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-white backdrop-blur-sm">
                    {photo.category}
                  </span>
                </button>

                <div className="flex flex-1 flex-col p-5">
                  <h2 className="font-display text-[18px] font-bold text-[#091c3a]">
                    {photo.title}
                  </h2>
                  <p className="mt-1.5 flex-1 text-[14px] leading-relaxed text-[#475569]">
                    {photo.caption}
                  </p>
                  <p className="mt-3 inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#0066cc]">
                    <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{photo.location}</span>
                  </p>
                </div>
              </li>
            ))}
          </ul>

          {/* Agency Visit CTA */}
          <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#d4e4f7] bg-[#f4f8fc] p-6 sm:flex-row sm:items-center sm:p-8">
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#0066cc]">
                Paris Agency · 6 Days a Week
              </p>
              <h2 className="mt-1 font-display text-[22px] font-bold text-[#091c3a]">
                Visit us at 65 Rue Louis Blanc, 75010 Paris
              </h2>
              <p className="mt-1 text-[14px] text-[#475569]">
                Monday to Saturday, 8:00 AM – 5:00 PM · Metro Louis Blanc (Lines 7 & 7bis)
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="tel:+33960419487"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#c2daf5] bg-white px-5 py-2.5 text-[14px] font-semibold text-[#091c3a] transition-colors hover:border-[#0066cc] hover:text-[#0066cc]"
              >
                <Phone className="h-4 w-4 text-[#0066cc]" />
                <span>+33 9 60 41 94 87</span>
              </a>
              <Link
                href="/#contact"
                className="inline-flex min-h-[44px] items-center rounded-full bg-[#0f3f8a] px-6 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-[#0066cc]"
              >
                Ask an advisor
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedPhoto.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#050c1a]/90 p-4 backdrop-blur-sm"
          onClick={() => setSelectedId(null)}
        >
          <div
            className="relative w-full max-w-[960px] overflow-hidden rounded-2xl bg-[#091c3a] text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedId(null)}
              aria-label="Close photo preview"
              className="absolute right-3 top-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/50 text-white transition-colors hover:bg-black/75"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative bg-black">
              <img
                src={selectedPhoto.src}
                alt={selectedPhoto.alt}
                className="max-h-[70vh] w-full object-contain"
              />
              {filteredPhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous photo"
                    className="absolute left-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white transition-colors hover:bg-black/80"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next photo"
                    className="absolute right-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white transition-colors hover:bg-black/80"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div className="flex flex-col justify-between gap-2 p-5 sm:flex-row sm:items-center">
              <div>
                <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[#7dd3fc]">
                  {selectedPhoto.category} · {selectedPhoto.location}
                </p>
                <h3 className="mt-0.5 font-display text-[19px] font-bold text-white">
                  {selectedPhoto.title}
                </h3>
                <p className="mt-1 text-[14px] text-white/80">{selectedPhoto.caption}</p>
              </div>
              <span className="shrink-0 text-[13px] font-semibold text-white/60">
                {selectedIndex + 1} / {filteredPhotos.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
