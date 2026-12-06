"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Phone, Plus } from "lucide-react";
import { FAQ_ITEMS } from "@/Mockdata";
import SectionHeader from "@/components/ui/SectionHeader";

export default function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="relative bg-[#f4f8fc] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1304px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,400px)_minmax(0,1fr)] lg:gap-16">
          <div>
            <SectionHeader
              eyebrow="FAQ"
              title="Frequently asked questions"
              subtitle="Quotes, baggage, payment, documents, changes and opening hours."
              align="left"
            />

            {/* One clear next step when the answer is not here */}
            <div className="mt-8 rounded-3xl bg-[#091c3a] p-6 text-white shadow-panel sm:p-7">
              <h3 className="font-display text-[20px] font-bold leading-tight">
                Still have a question?
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-white/80">
                Call our Paris desk, Monday to Saturday, 8am to 5pm.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <a
                  href="tel:+33960419487"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#0066cc] px-5 text-[15px] font-semibold text-white transition-[filter] duration-200 hover:brightness-110"
                >
                  <Phone className="h-4 w-4" />
                  <span className="tabular-nums">+33 9 60 41 94 87</span>
                </a>
                <a
                  href="#contact"
                  className="inline-flex min-h-[44px] items-center text-[15px] font-semibold text-[#93c5fd] underline underline-offset-4 transition-colors duration-200 hover:text-white"
                >
                  Request a quote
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
