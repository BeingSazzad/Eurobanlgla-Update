"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Fades a content group in once, the first time it scrolls into view (styles in globals.css).
 * The server sends it visible. Only after the page runs is a group that starts below the fold
 * hidden, so it stays readable if scripts fail, and anything already on screen never moves.
 * Nothing is hidden for visitors who prefer reduced motion.
 */
export default function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"idle" | "hidden" | "shown">("idle");

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;

    setState("hidden");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setState("shown");
        observer.disconnect();
      },
      { rootMargin: "0px 0px -60px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={className} data-reveal={state === "idle" ? undefined : state}>
      {children}
    </div>
  );
}
