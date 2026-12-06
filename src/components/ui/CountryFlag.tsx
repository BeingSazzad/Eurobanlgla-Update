import React from "react";
import FlagSprite from "@/components/ui/FlagSprite";

const SIZE_CLASSES = {
  sm: "w-[18px] h-[12px]",
  md: "w-[22px] h-[15px]",
  lg: "w-[28px] h-[19px]",
};

interface CountryFlagProps {
  /** SVG path for destinations (flag-icons, MIT licence). */
  flag?: string;
  /** Sprite index for the older country list still used by the hero. */
  flagIndex?: number;
  size?: "sm" | "md" | "lg";
}

/** One flag renderer for both data shapes: SVG file or sprite index. */
export default function CountryFlag({ flag, flagIndex = 0, size = "md" }: CountryFlagProps) {
  if (!flag) return <FlagSprite flagIndex={flagIndex} size={size} />;
  return (
    <img
      src={flag}
      alt=""
      aria-hidden="true"
      className={`inline-block shrink-0 rounded-sm object-cover shadow-[0_0_0_1px_rgba(255,255,255,0.22)] ${SIZE_CLASSES[size]}`}
    />
  );
}
