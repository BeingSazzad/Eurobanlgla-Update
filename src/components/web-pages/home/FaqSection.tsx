import Link from "next/link";
import { ArrowRight, CircleHelp } from "lucide-react";
import { FAQ_ITEMS } from "@/data/site";
import SectionHeader from "@/components/ui/SectionHeader";
import FaqAccordion from "./FaqAccordion";

/** The home page's short list of questions, with a link to the full FAQ page. */
export default function FaqSection() {
  return (
    <section id="faq" className="relative bg-surface section-y">
      <div className="mx-auto max-w-[1304px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,400px)_minmax(0,1fr)] lg:gap-16">
          <div className="[&_p]:text-[18px] lg:sticky lg:top-[120px]">
            <SectionHeader
              eyebrow="FAQ"
              icon={CircleHelp}
              title="Frequently asked questions"
              subtitle="Quick answers about booking, payment and travel documents."
              align="left"
            />
            <Link href="/faq" className="btn btn-outline mt-8 hidden lg:inline-flex">
              View all questions
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>

          <FaqAccordion items={FAQ_ITEMS.filter((item) => item.home)} />
          <Link href="/faq" className="btn btn-outline -mt-4 justify-self-start lg:hidden">
            View all questions
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
