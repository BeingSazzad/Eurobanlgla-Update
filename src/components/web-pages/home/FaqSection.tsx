"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, HelpCircle, Plus } from "lucide-react";
import { ASSETS, FAQ_ITEMS } from "@/Mockdata";

export default function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="relative bg-[#f4f8fc] pb-16 pt-8 sm:pb-20 sm:pt-10 lg:pb-24"
    >
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,390px)_minmax(0,1fr)] lg:gap-14">
          {/* Left Intro & Dark Advisor Call Card */}
          <div className="flex flex-col items-start">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#0066cc]/15 bg-white px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#091c3a] shadow-[0_2px_8px_rgba(15,23,42,0.05)]">
              <HelpCircle className="h-3.5 w-3.5 text-[#0066cc]" />
              <span>FAQS</span>
            </span>

            <h2 className="mt-5 font-display text-[36px] font-extrabold leading-[1.08] tracking-[-0.02em] text-[#091c3a] sm:text-[44px]">
              Frequently Asked{" "}
              <span className="block text-[#0066cc]">Questions</span>
            </h2>

            <p className="mt-4 max-w-[340px] text-[15px] leading-relaxed text-[#52647a]">
              Clear answers about negotiated fares, baggage rules, instalment
              payments, and passport or visa formalities.
            </p>

            {/* Compact Dark Navy CTA Card */}
            <div className="relative mt-8 w-full overflow-hidden rounded-2xl border border-[#1d4ed8]/25 bg-gradient-to-br from-[#0d1f3e] via-[#091529] to-[#050c1a] p-6 text-white shadow-[0_22px_45px_-16px_rgba(9,28,58,0.45)]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[#2563eb]/20 blur-2xl"
              />

              <div className="relative z-10 flex items-center gap-3">
                <div className="relative h-10 w-10 shrink-0 rounded-full bg-white p-0.5 shadow-sm">
                  <img
                    src={ASSETS.logoHeader}
                    alt="Euro Bangla desk"
                    className="h-full w-full rounded-full object-contain"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-[#091529] bg-[#22c55e]"
                  />
                </div>
                <div>
                  <p className="text-[13px] font-bold leading-tight text-white">
                    Talk to a travel specialist
                  </p>
                  <p className="mt-0.5 text-[11px] font-medium text-[#93c5fd]">
                    Mon–Sat · Bengali, French &amp; English
                  </p>
                </div>
              </div>

              <p className="relative z-10 mt-5 text-[17px] font-semibold leading-snug text-white">
                Have a quick flight question? Call our Paris desk for free
                advice.
              </p>

              <div className="relative z-10 mt-5 flex items-center gap-2">
                <a
                  href="tel:+33960419487"
                  className="inline-flex h-10 items-center justify-center rounded-lg bg-[#2563eb] px-5 text-[11px] font-extrabold uppercase tracking-[0.1em] text-white shadow-sm transition hover:bg-[#1d4ed8]"
                >
                  Call Paris desk
                </a>
                <a
                  href="#contact"
                  aria-label="Open quote request form"
                  title="Request a quote"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#2563eb] text-white shadow-sm transition hover:bg-[#1d4ed8]"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Stacked Accordion Cards */}
          <div className="rounded-2xl border border-[#dbe7f6] bg-[#e9f0f9]/85 p-2.5 sm:p-3">
            <div className="space-y-2.5">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openId === item.id;

                return (
                  <div
                    key={item.id}
                    className={`rounded-xl border bg-white transition-colors duration-200 ${
                      isOpen
                        ? "border-[#93c5fd] shadow-[0_6px_18px_-8px_rgba(37,99,235,0.22)]"
                        : "border-white/80 shadow-[0_1px_3px_rgba(15,23,42,0.04)] hover:border-[#bfdbfe]"
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => toggleItem(item.id)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6"
                    >
                      <span className="text-[16px] font-semibold leading-snug text-[#091c3a] sm:text-[18px]">
                        {item.question}
                      </span>
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg transition-colors ${
                          isOpen
                            ? "bg-[#eff6ff] text-[#0066cc]"
                            : "text-[#091c3a]/70"
                        }`}
                      >
                        <Plus
                          className={`h-4 w-4 transition-transform duration-200 ${
                            isOpen ? "rotate-45" : "rotate-0"
                          }`}
                        />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22, ease: "easeOut" }}
                          className="overflow-hidden"
                        >
                          <div className="border-t border-[#e2e8f0]/70 px-5 pb-4 pt-3 text-[15px] leading-relaxed text-[#52647a] sm:px-6 sm:text-[16px]">
                            {item.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
