import type { NextConfig } from "next";

// URLs of the previous eurobanglatravels.com (and renamed ones) that have an equivalent page here.
// Old pages without one (tours, hotels, bus, most blog posts) are left to 404 on purpose:
// Google treats a redirect to an unrelated page as a soft 404.
const MOVED: [from: string, to: string][] = [
  ["/flights", "/"],
  ["/privacy", "/privacy-policy"],
  ["/terms", "/terms-and-conditions"],
  ["/visa/uk", "/visa/united-kingdom"],
  ["/visa/usa", "/visa/united-states"],
  ["/visa/france", "/visa"],
  ["/hajj-umrah/economy-umrah-14", "/hajj-umrah/umrah-essential"],
  ["/hajj-umrah/premium-umrah-10", "/hajj-umrah/umrah-comfort"],
  ["/hajj-umrah/family-umrah", "/hajj-umrah"],
  ["/hajj-umrah/hajj-group-2026", "/hajj-umrah/hajj-standard"],
  ["/hajj-umrah/hajj", "/hajj-umrah/hajj-standard"],
  ["/blog/umrah-preparation", "/hajj-umrah"],
  ["/blog/visa-documents", "/visa"],
  ["/blog/flight-inquiry-tips", "/"],
];

const nextConfig: NextConfig = {
  redirects: async () => MOVED.map(([source, destination]) => ({ source, destination, permanent: true })),
  images: {
    unoptimized: true,
  },
  experimental: {
    optimizePackageImports: ["lucide-react", "antd", "motion"],
  },
};

export default nextConfig;
