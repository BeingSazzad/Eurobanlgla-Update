"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Plus } from "lucide-react";
import type { FaqItem } from "@/data/site";

/** Questions that open one at a time. Used by the home page list and every group on the FAQ page. */
export default function FaqAccordion({ items, questionTag = "h3" }: { items: FaqItem[]; questionTag?: "h2" | "h3" }) {
  const QuestionTag = questionTag;
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <div className="rounded-2xl border border-line-strong bg-tint/85 p-2.5 sm:p-3">
      <div className="space-y-2.5">
        {items.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div
              key={item.id}
              // Same states as a linked card (card-link): blue border and the card shadow when open or hovered
              className={`rounded-xl border bg-white transition-[border-color,box-shadow] duration-200 ${
                isOpen ? "border-brand/45 shadow-card" : "border-white hover:border-brand/45"
              }`}
            >
              <QuestionTag className="m-0">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6"
                >
                  <span className="text-[16px] font-semibold leading-snug text-ink sm:text-[18px]">{item.question}</span>
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg transition-colors ${
                      isOpen ? "bg-tint text-brand" : "text-ink/70"
                    }`}
                  >
                    <Plus className={`h-4 w-4 transition-transform duration-200 ${isOpen ? "rotate-45" : "rotate-0"}`} />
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
                <div className="border-t border-line/70 px-5 pb-4 pt-3 text-[15px] leading-relaxed text-muted sm:px-6 sm:text-[16px]">
                  {item.answer}
                </div>
              </motion.div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
