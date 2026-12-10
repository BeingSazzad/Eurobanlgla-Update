import type { MetadataRoute } from "next";
import { SITE_URL } from "@/config/site";
import { PILGRIMAGE_PLANS } from "@/data/hajj";
import { LEGAL_PAGES } from "@/data/legal";
import { VISA_COUNTRIES } from "@/data/visa";

const STATIC_PATHS = ["", "/about", "/contact", "/faq", "/gallery", "/visa", "/hajj-umrah"];

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...STATIC_PATHS,
    ...VISA_COUNTRIES.map((c) => `/visa/${c.slug}`),
    ...PILGRIMAGE_PLANS.map((p) => `/hajj-umrah/${p.slug}`),
    ...Object.keys(LEGAL_PAGES).map((slug) => `/${slug}`),
  ];
  return paths.map((path) => ({ url: `${SITE_URL}${path}` }));
}
