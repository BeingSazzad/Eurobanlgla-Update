import { BadgeCheck, Check, ShieldCheck, Tag, Wallet, type LucideIcon } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import { EXCLUSIVES } from "@/data/site";

// One line icon per theme: the price, how to pay, what if plans change
const ICONS: Record<string, LucideIcon> = {
  fares: Tag,
  payment: Wallet,
  changes: ShieldCheck,
};

/**
 * Home "Why book with us": the client's six benefits as three themes, each a short promise
 * and its two facts. Three columns read in one look; the hairline grid matches "What we do" on About.
 */
export default function ExclusivesSection() {
  return (
    <section id="exclusives" className="section-y bg-surface">
      <div className="mx-auto max-w-[1304px] px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Why book with us"
          icon={BadgeCheck}
          title="What you get with Euro Bangla"
          subtitle="Better fares, easy ways to pay and cover if your plans change."
        />

        {/* Hairlines only between the themes (the 1px gap shows the line colour), no boxes.
            On desktop each column is a subgrid, so titles, leads and fact lists line up across all three. */}
        <ul className="mt-12 grid gap-px overflow-hidden bg-line-strong lg:grid-cols-3 lg:gap-y-0">
          {EXCLUSIVES.map((item) => {
            const Icon = ICONS[item.id] ?? BadgeCheck;
            return (
              // Hover (not a link, so the text stays as it is): the cell turns white, a blue line grows
              // along its top and the icon lifts, the same feedback as the visa "How it works" steps
              <li
                key={item.id}
                className="group relative bg-surface px-1 py-8 transition-colors duration-150 hover:bg-white sm:px-8 lg:row-span-4 lg:grid lg:grid-rows-subgrid lg:content-start lg:py-10"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-brand transition-transform duration-300 ease-out group-hover:scale-x-100 motion-reduce:transition-none"
                />
                <Icon
                  aria-hidden="true"
                  className="h-8 w-8 text-brand transition-transform duration-150 ease-out motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:scale-110"
                  strokeWidth={1.5}
                />
                <h3 className="type-h3 mt-5 font-display text-ink">{item.title}</h3>
                <p className="mt-2 max-w-[40ch] text-[16px] leading-relaxed text-muted">{item.lead}</p>
                {/* The two facts behind the promise */}
                <ul className="mt-6 space-y-3 border-t border-line pt-6">
                  {item.points.map((point) => (
                    <li key={point} className="flex gap-3 text-[15px] leading-relaxed text-body">
                      <Check aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-brand" strokeWidth={2.5} />
                      {point}
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
