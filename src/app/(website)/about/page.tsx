import type { Metadata } from "next";
import Link from "next/link";
import { MessageCircle, Phone } from "lucide-react";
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
const H2 = "font-display text-[30px] font-bold tracking-tight text-[#091c3a] sm:text-[34px]";

export default function AboutPage() {
  return (
    <>
      <header className="bg-[#f4f8fc] py-16">
        <div className={WIDTH}>
          <h1 className="font-display text-[34px] font-bold leading-[1.1] tracking-[-0.02em] text-[#091c3a] sm:text-[44px]">
            About Euro Bangla Travels
          </h1>
          <p className="mt-4 max-w-[62ch] text-[18px] leading-relaxed text-[#52647a]">
            A travel agency in Paris, serving the European and Bangladeshi community since 2012.
          </p>
        </div>
      </header>

      <div className={`${WIDTH} space-y-24 pb-28 pt-16`}>
        <section className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className={H2}>Our story</h2>
            <p className="mt-5 text-[17px] leading-[1.75] text-[#334155]">
              Euro Bangla Travels was founded with a promise: to make travel simple, reliable and within reach. What
              started as a small team has grown into a travel partner for thousands of travellers.
            </p>
            <p className="mt-4 text-[17px] leading-[1.75] text-[#334155]">
              We believe travel should be honest and accessible. That is why you get a clear quote, straight advice on
              your papers and one agency to call from inquiry to departure.
            </p>
          </div>
          <img
            src={ASSETS.specialistPhoto}
            alt="The Euro Bangla Travels team around a table at the agency"
            className="aspect-[4/3] w-full rounded-2xl object-cover"
          />
        </section>

        <section>
          <h2 className={H2}>How we got here</h2>
          <ol className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
            {MILESTONES.map((m) => (
              <li key={m.year} className="border-t-2 border-[#0066cc] pt-4">
                <p className="font-display text-[26px] font-bold text-[#0066cc]">{m.year}</p>
                <h3 className="mt-1 text-[16px] font-bold text-[#091c3a]">{m.title}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-[#52647a]">{m.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="grid gap-12 md:grid-cols-2 lg:gap-16">
          {PURPOSE.map((p) => (
            <div key={p.title}>
              <h2 className={H2}>{p.title}</h2>
              <p className="mt-4 text-[18px] leading-relaxed text-[#091c3a]">{p.lead}</p>
              <ul className="mt-5 divide-y divide-[#e2ecf8] border-y border-[#e2ecf8]">
                {p.points.map((point) => (
                  <li key={point} className="py-3 text-[16px] text-[#334155]">
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <img
            src={ASSETS.formalitiesPhoto}
            alt="The Euro Bangla Travels team standing together in Bangladesh jerseys"
            loading="lazy"
            className="aspect-[4/3] w-full rounded-2xl object-cover"
          />
          <div>
            <h2 className={H2}>What we do</h2>
            <ul className="mt-5 grid gap-x-8 sm:grid-cols-2">
              {PACKAGES.map((service) => (
                <li key={service.id} className="border-b border-[#e2ecf8]">
                  <Link href={service.href} className="block py-3.5 text-[16px] font-semibold text-[#091c3a] hover:text-[#0066cc]">
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
            <h2 className={`${H2} mt-12`}>Visit or call us</h2>
            <p className="mt-4 text-[17px] leading-[1.75] text-[#334155]">
              65 Rue Louis Blanc, 75010 Paris
              <br />
              Monday to Saturday, 8:00 AM – 5:00 PM
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="https://wa.me/33758803516"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-md bg-[#0066cc] px-5 text-[15px] font-semibold text-white hover:brightness-110"
              >
                <MessageCircle aria-hidden="true" className="h-4 w-4" />
                Ask on WhatsApp
              </a>
              <a href="tel:+33960419487" className="inline-flex min-h-[48px] items-center gap-2 px-2 text-[15px] font-semibold text-[#0066cc] hover:underline">
                <Phone aria-hidden="true" className="h-4 w-4" />
                +33 9 60 41 94 87
              </a>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
