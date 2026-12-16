"use client";

import { useState } from "react";
import { ArrowUp } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "motion/react";

/** Floating round button, bottom right: a ring fills with scroll progress; click returns to the top. */
export default function BackToTop() {
  const { scrollY, scrollYProgress } = useScroll();
  const reduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => setVisible(y > 480));

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          aria-label="Back to top"
          onClick={() =>
            window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" })
          }
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.94 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="group fixed bottom-5 right-5 z-40 hidden lg:flex h-12 w-12 items-center justify-center rounded-full bg-brand text-white shadow-[0_8px_24px_-6px_rgba(0,102,204,0.55)] transition-colors hover:bg-brand-hover sm:bottom-6 sm:right-6"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 48 48"
            className="absolute inset-0 h-full w-full -rotate-90"
          >
            <circle
              cx="24"
              cy="24"
              r="22"
              fill="none"
              stroke="rgba(255, 255, 255, 0.3)"
              strokeWidth="2"
            />
            <motion.circle
              cx="24"
              cy="24"
              r="22"
              fill="none"
              stroke="#ffffff"
              strokeWidth="2"
              strokeLinecap="round"
              style={{ pathLength: scrollYProgress }}
            />
          </svg>
          <ArrowUp
            className="relative h-5 w-5 transition-transform duration-200 group-hover:-translate-y-0.5"
            strokeWidth={2.25}
          />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
