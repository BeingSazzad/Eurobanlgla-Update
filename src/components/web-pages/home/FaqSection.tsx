"use client";

import { useState } from "react";
import { motion } from "motion/react";
import {
  CircleHelp,
  Plus,
} from "lucide-react";
import { FAQ_ITEMS } from "@/data/site";
import SectionHeader from "@/components/ui/SectionHeader";

export default function FaqSection({ heading }: { heading?: "h1" }) {
  const QuestionTag = heading ? "h2" : "h3";
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="relative bg-[#f4f8fc] section-y">
      <div className="mx-auto max-w-[1304px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,400px)_minmax(0,1fr)] lg:gap-16">
          <div className="lg:sticky lg:top-[120px]">
            <SectionHeader
              heading={heading}
              eyebrow="FAQ"
              icon={CircleHelp}
              title="Frequently asked questions"
              subtitle="Quick answers about booking, payment and travel documents."
              align="left"
            />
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
                    <QuestionTag className="m-0">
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
                    </QuestionTag>

                    {/* Always in the HTML so search engines can read the answers; inert while closed. */}
                    <motion.div
                      initial={false}
                      animate={isOpen ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: "easeOut" }}
                      inert={!isOpen}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-[#e2e8f0]/70 px-5 pb-4 pt-3 text-[15px] leading-relaxed text-[#52647a] sm:px-6 sm:text-[16px]">
                        {item.answer}
                      </div>
                    </motion.div>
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
