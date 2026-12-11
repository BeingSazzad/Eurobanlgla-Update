"use client";

import type { ComponentProps } from "react";

/**
 * A page's banner photo, drawn by a client component on purpose. React adds a preload hint for every eager
 * <img> of a Server Component to the page's RSC data, and Next.js prefetches that data for each link on
 * screen, so a banner written straight into a page would also download on every page that links to it.
 */
export default function BannerPhoto({ alt, ...props }: ComponentProps<"img"> & { alt: string }) {
  return <img alt={alt} {...props} />;
}
