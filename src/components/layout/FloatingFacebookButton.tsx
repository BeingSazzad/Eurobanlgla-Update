"use client";

import React from "react";
import { ASSETS } from "@/Mockdata";

export default function FloatingFacebookButton() {
  return (
    <a
      href="https://facebook.com/EuroBanglaTravels"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Euro Bangla Travels on Facebook"
      className="fixed bottom-6 right-6 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-[#1877f2] ring-2 ring-white/25 shadow-[0_12px_28px_-6px_rgba(24,119,242,0.55)] transition-[filter,transform] duration-200 hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1877f2] sm:h-[54px] sm:w-[54px]"
    >
      <img
        src={ASSETS.facebookCircleIcon}
        alt="Facebook"
        className="h-6 w-6"
      />
    </a>
  );
}
