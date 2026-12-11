import Link from "next/link";
import { VISA_COUNTRIES } from "@/data/visa";

/** Every country on one screen; each tile opens that country's visa page. */
export default function CountryGrid() {
  return (
    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
      {VISA_COUNTRIES.map((country) => (
        <li key={country.slug}>
          <Link
            href={`/visa/${country.slug}`}
            className="group card-link flex h-full items-center gap-4 rounded-2xl border border-line-strong bg-white p-4 sm:px-6 sm:py-5"
          >
            {/* Lazy: React preloads the eager images of a Server Component on every page that prefetches this one */}
            <img
              src={`/assets/flags/${country.code}.svg`}
              alt=""
              loading="lazy"
              className="h-11 w-11 shrink-0 rounded-full object-cover ring-1 ring-black/10"
            />
            <span className="min-w-0">
              <span className="type-h4 block text-ink transition-colors duration-150 group-hover:text-brand">
                {country.name}
              </span>
              <span className="mt-1 block text-[14px] leading-snug text-muted">{country.visaTypes}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
