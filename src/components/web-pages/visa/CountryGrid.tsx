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
            className="group flex h-full items-center gap-4 rounded-[14px] border border-[#dce7f5] bg-white p-4 transition-[border-color,box-shadow] hover:border-[#0066cc]/50 hover:shadow-card sm:px-6 sm:py-5"
          >
            <img
              src={`/assets/flags/${country.code}.svg`}
              alt=""
              className="h-11 w-11 shrink-0 rounded-full object-cover ring-1 ring-black/10"
            />
            <span className="min-w-0">
              <span className="block text-[17px] font-bold leading-snug text-[#0b2859] group-hover:text-[#0066cc]">
                {country.name}
              </span>
              <span className="mt-1 block text-[14px] leading-snug text-[#52647a]">{country.visaTypes}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
