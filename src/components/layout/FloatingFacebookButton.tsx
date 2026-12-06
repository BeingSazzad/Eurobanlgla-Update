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
      className="fixed bottom-5 left-5 z-40 flex h-[56px] w-[56px] items-center justify-center rounded-full bg-[#1877f2] shadow-card transition-[filter] duration-200 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1877f2] sm:h-[62px] sm:w-[62px]"
    >
      <img
        src={ASSETS.facebookCircleIcon}
        alt="Facebook"
        className="h-7 w-7"
      />
    </a>
  );
}
