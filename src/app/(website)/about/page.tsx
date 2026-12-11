import { MAPS_URL, PHONE, PHONE_HREF, WHATSAPP_URL } from "@/config/contact";
import Reveal from "@/components/web-pages/hajj/Reveal";
import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BedDouble,
  Bus,
  Flag,
  HandHeart,
  MapIcon,
  MapPin,
  MessageCircle,
  MoonStar,
  Phone,
  Plane,
  Stamp,
  Target,
  Telescope,
  type LucideIcon,
} from "lucide-react";
import BannerPhoto from "@/components/ui/BannerPhoto";
import { Eyebrow } from "@/components/ui/SectionHeader";
import { ASSETS, PACKAGES } from "@/data/site";

export const metadata: Metadata = {
  title: "About us",
  description: "Euro Bangla Travel has served travellers from Paris since 2012 with flights, Hajj and Umrah, visa help, tours, hotels and bus tickets.",
};

// Story, milestones, mission and vision follow eurobanglatravels.com/about.
const MILESTONES = [
  { year: "2012", title: "The start", text: "Euro Bangla Travel opens with a promise to make travel simple and reliable." },
  { year: "2015", title: "Going international", text: "International ticketing and visa services for more destinations." },
  { year: "2018", title: "15,000 travellers", text: "We pass 15,000 travellers served." },
  { year: "2021", title: "Hajj & Umrah", text: "Pilgrimage services grow, with dedicated support and packages." },
  { year: "Today", title: "Still going", text: "Families, pilgrims and business travellers, from one desk." },
];

const PURPOSE = [
  {
    icon: Target,
    title: "Our mission",
    lead: "Transparent, reliable and attentive travel help.",
    points: [
      "Clear pricing with no hidden booking fees",
      "Specialist care for Hajj and Umrah",
      "Flights, hotels and visa files handled together",
    ],
  },
  {
    icon: Telescope,
    title: "Our vision",
    lead: "To be the travel agency our community trusts to link Europe, Bangladesh and the world.",
    points: [
      "Wider airline and hotel networks",
      "A high standard of care for pilgrims",
      "Relationships that last beyond one trip",
    ],
  },
];

/** Same icons as the main menu where a service has one (Plane, MoonStar, Stamp). */
const SERVICE_ICONS: Record<string, LucideIcon> = {
  flights: Plane,
  "hajj-umrah": MoonStar,
  visa: Stamp,
  tours: MapIcon,
  hotels: BedDouble,
  bus: Bus,
};

const WIDTH = "mx-auto max-w-[1304px] px-4 sm:px-6 lg:px-8";
const H2 =
  "type-h2 mt-5 max-w-[20ch] font-display font-bold text-ink";

/** The pill and large heading that open every section on this page. */
function Heading({ label, icon, children }: { label: string; icon: LucideIcon; children: string }) {
  return (
    <>
      {/* Same label as every other section heading on the site */}
      <Eyebrow label={label} icon={icon} />
      <h2 className={H2}>{children}</h2>
    </>
  );
}

export default function AboutPage() {
  return (
    <>
      <header className="page-top pb-10 lg:pb-16">
        <div className={`${WIDTH} grid items-center gap-10 lg:grid-cols-2 lg:gap-16`}>
          <div>
            <Eyebrow label="About us" icon={HandHeart} />
            <h1 className="type-h2 mt-4 max-w-[18ch] font-display font-bold text-ink">
              Travel made simple since 2012
            </h1>
            <p className="mt-4 max-w-[56ch] text-[17px] leading-relaxed text-muted">
              Euro Bangla Travel was founded with a promise: to make travel simple, reliable and within reach. We serve
              the European and Bangladeshi community with a clear quote, straight advice on your papers and one agency to
              call from inquiry to departure.
            </p>
          </div>
          {/* The photo carries one fact from the story, so the page opens with something to remember */}
          <div className="relative">
            <BannerPhoto
              src={ASSETS.specialistPhoto}
              fetchPriority="high"
              alt="The Euro Bangla Travel team around a table at the agency"
              className="aspect-[4/3] w-full rounded-3xl object-cover"
            />
            <div className="absolute bottom-4 left-4 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-panel sm:bottom-6 sm:left-6 sm:px-5 sm:py-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-tint text-brand">
                <Plane aria-hidden="true" className="h-5 w-5" strokeWidth={1.75} />
              </span>
              <span>
                <span className="block font-display text-[22px] font-bold leading-none text-ink">15,000+</span>
                <span className="mt-1 block text-[14px] text-muted">travellers since 2012</span>
              </span>
            </div>
          </div>
        </div>
      </header>

      <section className="bg-surface section-y">
        <div className={WIDTH}>
          <Heading label="Our journey" icon={Plane}>
            From a small team to thousands of travellers
          </Heading>
          {/* Draws once as it comes into view: each stop appears, then its line runs on to the next year */}
          <Reveal>
          <ol className="mt-14 grid gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
            {MILESTONES.map((m, i) => (
              <li key={m.year} style={{ "--i": i } as CSSProperties}>
                {/* Stop on the route: a dot, then a dotted line to the next one */}
                <div aria-hidden="true" className="flex items-center gap-3 pr-3">
                  <span className="route-stop-dot h-3 w-3 shrink-0 rounded-full bg-brand ring-4 ring-brand/15" />
                  <span className="route-stop-line flex-1 border-t-2 border-dotted border-brand/40" />
                </div>
                <p className="mt-6 font-display text-[44px] font-semibold leading-none tracking-[-0.03em] text-brand">
                  {m.year}
                </p>
                <h3 className="type-h4 mt-3 pr-5 text-ink">{m.title}</h3>
                <p className="mt-2 pr-6 text-[15px] leading-relaxed text-muted">{m.text}</p>
              </li>
            ))}
          </ol>
          </Reveal>
        </div>
      </section>

      <section className="section-y">
        <div className={WIDTH}>
          <Heading label="What drives us" icon={HandHeart}>
            Honest travel help, from first call to flight home
          </Heading>
          <div className="mt-14 grid gap-12 md:grid-cols-2 lg:gap-16">
            {PURPOSE.map(({ icon: Icon, ...p }) => (
              <div key={p.title} className="border-t border-line-strong pt-6">
                <div className="flex items-center gap-4">
                  {/* Same square icon frame as the visa "How it works" steps */}
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border-2 border-line bg-white">
                    <Icon aria-hidden="true" className="h-7 w-7 text-brand" strokeWidth={1.5} />
                  </span>
                  <h3 className="type-h3 font-display text-brand">{p.title}</h3>
                </div>
                <p className="mt-3 max-w-[48ch] text-[18px] leading-relaxed text-ink">{p.lead}</p>
                <ul className="mt-5 space-y-3">
                  {p.points.map((point) => (
                    <li key={point} className="flex items-baseline gap-3 text-[16px] text-muted">
                      <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 -translate-y-0.5 rounded-full bg-brand" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface section-y">
        <div className={WIDTH}>
          <Heading label="What we do" icon={Flag}>
            One agency for the whole trip
          </Heading>
          {/* Hairlines only between the services (the 1px gap shows the line colour), no boxes */}
          <ul className="mt-12 grid gap-px overflow-hidden bg-line-strong sm:grid-cols-2 lg:grid-cols-3">
            {PACKAGES.map((service) => {
              const Icon = SERVICE_ICONS[service.id] ?? Plane;
              return (
                <li key={service.id} className="group bg-surface">
                  <Link
                    href={service.href}
                    className="group flex h-full gap-5 px-1 py-7 transition-colors duration-150 hover:bg-white sm:px-7 lg:py-9"
                  >
                    <Icon aria-hidden="true" className="h-8 w-8 shrink-0 text-brand" strokeWidth={1.5} />
                    <span className="flex min-w-0 flex-col">
                      <span className="type-h4 text-ink">{service.title}</span>
                      <span className="mt-1.5 text-[15px] leading-relaxed text-muted">{service.description}</span>
                      {/* Says where the link goes, so it is clear every service can be clicked */}
                      <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-[14px] font-semibold text-brand">
                        {service.cta}
                        <ArrowRight
                          aria-hidden="true"
                          className="h-4 w-4 transition-transform duration-200 motion-safe:group-hover:translate-x-1"
                        />
                      </span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Extra bottom padding: the footer's rounded top overlaps the page */}
      <section className="pb-footer pt-14 lg:pt-24">
        <div className={`${WIDTH} grid items-center gap-10 lg:grid-cols-2 lg:gap-16`}>
          <Reveal>
            <img
              src={ASSETS.formalitiesPhoto}
              alt="The Euro Bangla Travel team standing together in Bangladesh jerseys"
              loading="lazy"
              className="aspect-[4/3] w-full rounded-3xl object-cover"
            />
          </Reveal>
          <div>
            <Heading label="Visit or call us" icon={MapPin}>
              Come and talk to us
            </Heading>
            <p className="mt-6 text-[18px] leading-[1.75] text-body">
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-line-strong underline-offset-4 transition-colors duration-150 hover:text-brand hover:decoration-brand"
              >
                65 Rue Louis Blanc, 75010 Paris
              </a>
              <br />
              Monday to Saturday, 8:00 AM – 5:00 PM
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary w-full sm:w-auto"
              >
                <MessageCircle aria-hidden="true" className="h-4 w-4" />
                Ask on WhatsApp
              </a>
              <a href={PHONE_HREF} className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 px-2 sm:w-auto text-[15px] font-semibold text-brand hover:underline">
                <Phone aria-hidden="true" className="h-4 w-4" />
                {PHONE}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
