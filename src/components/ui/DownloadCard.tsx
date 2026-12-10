import { Download, FileText } from "lucide-react";

/**
 * A PDF to save, in a page's side column: "Your checklist" on the visa pages,
 * "Package details" on Hajj and Umrah. The link downloads the file straight away.
 */
export default function DownloadCard({
  title,
  href,
  name,
  meta,
}: {
  title: string;
  href: string;
  name: string;
  meta: string;
}) {
  return (
    <section className="rounded-2xl border border-line-strong bg-white p-6">
      <h2 className="type-h4 font-display text-ink">{title}</h2>
      <a href={href} download className="group mt-4 flex items-center gap-3.5 border-t border-line pt-4">
        <FileText aria-hidden="true" className="h-8 w-8 shrink-0 text-brand" strokeWidth={1.5} />
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[15px] font-semibold text-ink transition-colors duration-150 group-hover:text-brand">
            {name}
          </span>
          <span className="block text-[14px] text-muted">{meta}</span>
        </span>
        <Download
          aria-hidden="true"
          className="h-5 w-5 shrink-0 text-ink transition-transform group-hover:text-brand motion-safe:group-hover:translate-y-0.5"
        />
      </a>
    </section>
  );
}
