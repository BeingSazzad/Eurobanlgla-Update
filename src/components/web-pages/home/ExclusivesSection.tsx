"use client";

import { useRef } from "react";
import { motion, useMotionValue, useMotionValueEvent, useScroll, useSpring, useTransform } from "motion/react";
import { Award, BadgeCheck, CreditCard, RefreshCw, ShieldCheck, Ticket, Wallet, type LucideIcon } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import { EXCLUSIVES } from "@/data/site";

// One line icon per benefit, keyed by its id in EXCLUSIVES
const ICONS: Record<string, LucideIcon> = {
  experts: Award,
  fares: Ticket,
  instalments: CreditCard,
  vouchers: Wallet,
  flexible: RefreshCw,
  insurance: ShieldCheck,
};

// The rail runs between the first and last node, on the left on phones and down the middle on desktop
const RAIL = "absolute bottom-4 left-5 top-4 lg:left-1/2";

/**
 * Home "Why book with us": the six benefits along a timeline that fills, with a plane, as you scroll.
 * Hovering a card lifts it, turns its border blue and fills its icon.
 * Reduced motion: the rail shows full and the plane stays out (CSS, so server and client render the same).
 */
export default function ExclusivesSection() {
  const timelineRef = useRef<HTMLDivElement>(null);

  // 0 when the timeline top reaches the middle of the screen, 1 when its bottom does
  const { scrollYProgress } = useScroll({ target: timelineRef, offset: ["start center", "end center"] });
  const progress = useSpring(scrollYProgress, { stiffness: 80, damping: 22, restDelta: 0.001 });
  const planeY = useTransform(progress, [0, 1], ["0%", "100%"]);

  // The plane glyph points north-east, so 135deg faces down and -45deg up: it turns the way the reader scrolls
  const heading = useMotionValue(135);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => {
    const previous = scrollY.getPrevious() ?? y;
    if (y !== previous) heading.set(y > previous ? 135 : -45);
  });
  const planeRotate = useSpring(heading, { stiffness: 260, damping: 30 });

  return (
    <section id="exclusives" className="section-y bg-gradient-to-b from-surface to-[#ebf2fa]">
      <div className="mx-auto max-w-[1120px] px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Why book with us"
          icon={BadgeCheck}
          title="What you get with Euro Bangla"
          subtitle="Better fares, easy ways to pay and cover if your plans change."
        />

        <div ref={timelineRef} className="relative mt-16">
          {/* Track, and the part already scrolled past */}
          <div aria-hidden="true" className={`${RAIL} w-[2px] -translate-x-1/2 rounded-full bg-brand/15`}>
            <motion.div
              style={{ scaleY: progress, originY: 0 }}
              className="h-full w-full rounded-full bg-gradient-to-b from-brand via-[#2584fa] to-[#3898ff] motion-reduce:[transform:none]!"
            />
          </div>

          {/* The plane rides the tip of the filled part */}
          <div aria-hidden="true" className={`${RAIL} pointer-events-none z-20 w-0 motion-reduce:hidden`}>
            <motion.div style={{ y: planeY }} className="h-full w-0">
              <div className="flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-brand/25 bg-white shadow-card">
                <motion.img
                  src="/assets/figma/b8968629-e26b-43dd-9c5f-c52535ef97d5.svg"
                  alt=""
                  style={{ rotate: planeRotate }}
                  className="h-[22px] w-[22px]"
                />
              </div>
            </motion.div>
          </div>

          <ul className="space-y-8 lg:space-y-10">
            {EXCLUSIVES.map((item, i) => {
              const Icon = ICONS[item.id] ?? Award;
              const onLeft = i % 2 === 0;

              return (
                <li key={item.id} className="relative pl-14 lg:grid lg:grid-cols-2 lg:gap-16 lg:pl-0">
                  <span
                    aria-hidden="true"
                    className="absolute left-5 top-8 z-10 h-4 w-4 -translate-x-1/2 rounded-full bg-white ring-[3px] ring-brand lg:left-1/2"
                  />

                  {/* Text stays left-aligned on both sides: a ragged left edge is hard to read */}
                  <div
                    className={`group flex items-start gap-4 rounded-3xl border border-line-strong bg-white p-6 shadow-card transition duration-300 ease-out hover:border-brand/35 hover:shadow-panel motion-safe:hover:-translate-y-0.5 sm:p-7 lg:w-full lg:max-w-[460px] ${
                      onLeft ? "lg:col-start-1 lg:ml-auto" : "lg:col-start-2 lg:mr-auto"
                    }`}
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-tint text-brand ring-1 ring-brand/10 transition-colors duration-300 group-hover:bg-brand group-hover:text-white">
                      <Icon aria-hidden="true" className="h-5 w-5" strokeWidth={1.75} />
                    </span>
                    <div className="min-w-0">
                      <h3 className="type-h4 font-display text-ink">{item.title}</h3>
                      <p className="mt-2 text-[15px] leading-relaxed text-muted">{item.description}</p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
