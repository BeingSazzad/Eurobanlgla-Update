import { OPENS, CLOSES } from "@/lib/openingHours";
import JsonLd from "@/components/ui/JsonLd";
import { ADDRESS, EMAIL, MAPS_URL, BOOKING_LINES, LANDLINE_HREF, SOCIAL } from "@/config/contact";
import { SITE_NAME, SITE_URL } from "@/config/site";

/** Business and site name data; Google reads both from the home page. */
export default function AgencyJsonLd() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@graph": [
          { "@type": "WebSite", name: SITE_NAME, url: `${SITE_URL}/` },
          {
            "@type": "TravelAgency",
            "@id": `${SITE_URL}/#agency`,
            name: SITE_NAME,
            url: `${SITE_URL}/`,
            logo: `${SITE_URL}/assets/brand/euro-bangla-logo.png`,
            image: `${SITE_URL}/assets/brand/euro-bangla-team-office.jpg`,
            telephone: [...BOOKING_LINES.map(({ href }) => href.slice(4)), LANDLINE_HREF.slice(4)],
            email: EMAIL,
            foundingDate: "2012",
            address: {
              "@type": "PostalAddress",
              streetAddress: ADDRESS.street,
              postalCode: ADDRESS.postalCode,
              addressLocality: ADDRESS.city,
              addressCountry: ADDRESS.country,
            },
            hasMap: MAPS_URL,
            openingHoursSpecification: {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
              opens: OPENS + ":00",
              closes: CLOSES + ":00",
            },
            // X is left out until the account is confirmed to be the agency's.
            sameAs: [SOCIAL.facebook, SOCIAL.instagram, SOCIAL.youtube],
          },
        ],
      }}
    />
  );
}
