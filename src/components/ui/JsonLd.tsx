import { SITE_URL } from "@/config/site";

/** Structured data for search engines. "<" is escaped so content cannot close the script tag. */
export default function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

/** Breadcrumb data from [name, path] pairs, in the order the visible breadcrumb shows them. */
export function BreadcrumbJsonLd({ trail }: { trail: [name: string, path: string][] }) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: trail.map(([name, path], i) => ({
          "@type": "ListItem",
          position: i + 1,
          name,
          item: `${SITE_URL}${path}`,
        })),
      }}
    />
  );
}
