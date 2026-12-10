/**
 * Site-wide SEO settings. Page titles are set per page and get the suffix below
 * from the root layout's title template; descriptions and social data fall back to these.
 */
export const SITE_NAME = "Euro Bangla Travel";

export const SITE_TITLE = "Euro Bangla Travel — Flights, Hajj & Umrah and visa help from Paris";

export const SITE_DESCRIPTION =
  "Paris travel agency since 2012. Flights to Bangladesh, India, Sri Lanka and Africa, Hajj and Umrah packages, and visa help in your language.";

/** Production origin. NEXT_PUBLIC_SITE_URL overrides it, e.g. for a staging domain. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.eurobanglatravels.com").replace(/\/$/, "");

/**
 * A page that sets its own `openGraph` replaces the root one entirely, so spread this into it.
 * og:title and og:description are filled from the page's title and description.
 */
export const OPEN_GRAPH = { type: "website", siteName: SITE_NAME, locale: "en_GB", url: "./" } as const;
