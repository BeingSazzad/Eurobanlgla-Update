import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BreadcrumbJsonLd } from "@/components/ui/JsonLd";
import RoutePattern from "@/components/ui/RoutePattern";
import { LEGAL_PAGES, LEGAL_UPDATED, getLegalPage } from "@/data/legal";

// Only the slugs listed in LEGAL_PAGES exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(LEGAL_PAGES).map((legal) => ({ legal }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ legal: string }>;
}): Promise<Metadata> {
  const page = getLegalPage((await params).legal);
  return page
    ? { title: page.title, description: page.metaDescription ?? page.intro }
    : {};
}

export default async function LegalPageRoute({
  params,
}: {
  params: Promise<{ legal: string }>;
}) {
  const { legal } = await params;
  const page = getLegalPage(legal);
  if (!page) notFound();

  return (
    <>
      <BreadcrumbJsonLd trail={[["Home", "/"], [page.title, `/${legal}`]]} />
      {/* Same banner layout as the other pages; flight routes instead of a photo, since these are text pages */}
      <header className="relative isolate overflow-hidden bg-[linear-gradient(90deg,#071a3d_0%,#0b2859_55%,#0f3f8a_100%)] text-white">
        <RoutePattern className="-z-10" />
        <div className="mx-auto max-w-[1304px] px-4 pb-10 pt-10 sm:px-6 lg:flex lg:min-h-[400px] lg:flex-col lg:justify-between lg:px-8 lg:pb-12 lg:pt-10">
          <nav aria-label="Breadcrumb" className="text-[14px] text-white/80">
            <Link href="/" className="font-semibold text-white hover:underline">
              Home
            </Link>
            <span aria-hidden="true" className="mx-2">/</span>
            <span aria-current="page">{page.title}</span>
          </nav>

          <div className="mt-10 lg:mt-0">
            <h1 className="type-h1 font-display font-bold">{page.title}</h1>
            <p className="mt-4 max-w-[70ch] text-[17px] leading-relaxed text-white/90">{page.intro}</p>
            <p className="mt-4 text-[14px] text-white/70">Last updated: {LEGAL_UPDATED}</p>
          </div>
        </div>
      </header>

      <article className="mx-auto max-w-[1304px] px-4 sm:px-6 lg:px-8 pb-footer pt-14 [&>*]:max-w-[760px]">
        {page.sections.map((section, i) => (
          <section key={section.heading} className="mt-10 first:mt-0">
            <h2 className="font-display text-[24px] font-bold text-[#091c3a]">
              {i + 1}. {section.heading}
            </h2>
            {section.paragraphs?.map((p) => (
              <p key={p} className="mt-3 text-[16px] leading-[1.7] text-[#334155]">
                {p}
              </p>
            ))}
            {section.bullets && (
              <ul className="mt-3 list-disc space-y-2 pl-5 text-[16px] leading-[1.7] text-[#334155]">
                {section.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            )}
          </section>
        ))}

        <nav
          aria-label="Other legal pages"
          className="mt-14 flex flex-wrap gap-x-6 gap-y-2 border-t border-[#d4e4f7] pt-6 text-[14px] font-semibold"
        >
          {Object.entries(LEGAL_PAGES)
            .filter(([slug]) => slug !== legal)
            .map(([slug, other]) => (
              <Link key={slug} href={`/${slug}`} className="inline-flex min-h-11 items-center text-[#0066cc] hover:underline">
                {other.linkLabel}
              </Link>
            ))}
        </nav>
      </article>
    </>
  );
}
