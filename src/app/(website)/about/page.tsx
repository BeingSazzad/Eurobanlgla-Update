import type { Metadata } from "next";
import Link from "next/link";
import { Flag, HandHeart, MapPin, MessageCircle, Phone, Plane, type LucideIcon } from "lucide-react";
import { ASSETS, PACKAGES } from "@/Mockdata";

export const metadata: Metadata = {
  title: "About us | Euro Bangla Travels",
  description: "A travel agency in Paris since 2012: flights, Hajj and Umrah, visas, tours, hotels and bus tickets.",
};

// Story, milestones, mission and vision follow eurobanglatravels.com/about.
const MILESTONES = [
  { year: "2012", title: "The start", text: "Euro Bangla Travels opens with a promise to make travel simple and reliable." },
  { year: "2015", title: "Going international", text: "International ticketing and visa services for more destinations." },
  { year: "2018", title: "15,000 travellers", text: "We pass 15,000 travellers served." },
  { year: "2021", title: "Hajj & Umrah", text: "Pilgrimage services grow, with dedicated support and packages." },
  { year: "Today", title: "Still going", text: "Families, pilgrims and business travellers, from one desk." },
];

const PURPOSE = [
  {
    title: "Our mission",
    lead: "Transparent, reliable and attentive travel help.",
    points: [
      "Clear pricing with no hidden booking fees",
      "Specialist care for Hajj and Umrah",
      "Flights, hotels and visa files handled together",
    ],
  },
  {
    title: "Our vision",
    lead: "To be the travel agency our community trusts to link Europe, Bangladesh and the world.",
    points: [
      "Wider airline and hotel networks",
      "A high standard of care for pilgrims",
      "Relationships that last beyond one trip",
    ],
  },
];

const WIDTH = "mx-auto max-w-[1304px] px-4 sm:px-6 lg:px-8";
const H2 =
  "mt-5 max-w-[20ch] text-balance font-display text-[34px] font-semibold leading-[1.08] tracking-[-0.03em] text-[#091c3a] sm:text-[48px]";

/** The pill and large heading that open every section on this page. */
function Heading({ label, icon: Icon, children }: { label: string; icon: LucideIcon; children: string }) {
  return (
    <>
      <span className="inline-flex items-center gap-2 rounded-full bg-[#e3f0fd] px-3.5 py-1.5 text-[14px] font-medium text-[#0b2859]">
        <Icon aria-hidden="true" className="h-4 w-4 text-[#0066cc]" />
        {label}
      </span>
      <h2 className={H2}>{children}</h2>
    </>
  );
}

export default function AboutPage() {
  return (
    <>
      <header className="py-12 lg:py-20">
        <div className={`${WIDTH} grid items-center gap-10 lg:grid-cols-2 lg:gap-16`}>
          <div>
            <h1 className="type-h1 max-w-[14ch] text-balance font-display font-semibold text-[#091c3a]">
              Travel made simple since 2012
            </h1>
            <p className="mt-6 max-w-[56ch] text-[18px] leading-relaxed text-[#52647a]">
              Euro Bangla Travels was founded with a promise: to make travel simple, reliable and within reach. We serve
              the European and Bangladeshi community with a clear quote, straight advice on your papers and one agency to
              call from inquiry to departure.
            </p>
          </div>
          <img
            src={ASSETS.specialistPhoto}
            alt="The Euro Bangla Travels team around a table at the agency"
            className="aspect-[4/3] w-full rounded-3xl object-cover"
          />
        </div>
      </header>

      <section className="bg-[#f4f8fc] py-12 lg:py-20">
        <div className={WIDTH}>
          <Heading label="Our journey" icon={Plane}>
            From a small team to thousands of travellers
          </Heading>
          <ol className="mt-14 grid gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
            {MILESTONES.map((m) => (
              <li key={m.year}>
                {/* Stop on the route: a dot, then a dotted line to the next one */}
                <div aria-hidden="true" className="flex items-center gap-3 pr-3">
                  <span className="h-3 w-3 shrink-0 rounded-full bg-[#0066cc] ring-4 ring-[#0066cc]/15" />
                  <span className="flex-1 border-t-2 border-dotted border-[#0066cc]/40" />
                </div>
                <p className="mt-6 font-display text-[44px] font-semibold leading-none tracking-[-0.03em] text-[#0066cc]">
                  {m.year}
                </p>
                <h3 className="mt-3 pr-5 text-[18px] font-semibold text-[#091c3a]">{m.title}</h3>
                <p className="mt-2 pr-6 text-[15px] leading-relaxed text-[#52647a]">{m.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-12 lg:py-20">
        <div className={WIDTH}>
          <Heading label="What drives us" icon={HandHeart}>
            Honest travel help, from first call to flight home
          </Heading>
          <div className="mt-14 grid gap-12 md:grid-cols-2 lg:gap-16">
            {PURPOSE.map((p) => (
              <div key={p.title} className="border-t border-[#d4e4f7] pt-6">
                <h3 className="font-display text-[24px] font-semibold text-[#0066cc]">{p.title}</h3>
                <p className="mt-3 max-w-[48ch] text-[18px] leading-relaxed text-[#091c3a]">{p.lead}</p>
                <ul className="mt-5 space-y-3">
                  {p.points.map((point) => (
                    <li key={point} className="flex items-baseline gap-3 text-[16px] text-[#52647a]">
                      <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 -translate-y-0.5 rounded-full bg-[#0066cc]" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f4f8fc] py-12 lg:py-20">
        <div className={WIDTH}>
          <Heading label="What we do" icon={Flag}>
            One agency for the whole trip
          </Heading>
          <ul className="mt-12 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {PACKAGES.map((service) => (
              <li key={service.id} className="border-t border-[#d4e4f7]">
                <Link href={service.href} className="group block py-6">
                  <span className="block text-[18px] font-semibold text-[#091c3a] group-hover:text-[#0066cc]">
                    {service.title}
                  </span>
                  <span className="mt-1.5 block text-[15px] leading-relaxed text-[#52647a]">{service.description}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Extra bottom padding: the footer's rounded top overlaps the page */}
      <section className="pb-28 pt-20 sm:pt-28">
        <div className={`${WIDTH} grid items-center gap-10 lg:grid-cols-2 lg:gap-16`}>
          <img
            src={ASSETS.formalitiesPhoto}
            alt="The Euro Bangla Travels team standing together in Bangladesh jerseys"
            loading="lazy"
            className="aspect-[4/3] w-full rounded-3xl object-cover"
          />
          <div>
            <Heading label="Visit or call us" icon={MapPin}>
              Come and talk to us in Paris
            </Heading>
            <p className="mt-6 text-[18px] leading-[1.75] text-[#334155]">
              65 Rue Louis Blanc, 75010 Paris
              <br />
              Monday to Saturday, 8:00 AM – 5:00 PM
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="https://wa.me/33758803516"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full sm:w-auto bg-[#0066cc] px-6 text-[15px] font-semibold text-white hover:brightness-110"
              >
                <MessageCircle aria-hidden="true" className="h-4 w-4" />
                Ask on WhatsApp
              </a>
              <a href="tel:+33960419487" className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 px-2 sm:w-auto text-[15px] font-semibold text-[#0066cc] hover:underline">
                <Phone aria-hidden="true" className="h-4 w-4" />
                +33 9 60 41 94 87
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
