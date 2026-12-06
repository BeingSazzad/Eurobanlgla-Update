import React from "react";
import type { LucideIcon } from "lucide-react";

interface EyebrowProps {
  label: string;
  icon?: LucideIcon;
  dark?: boolean;
}

/** Small outlined label above a heading: icon plus uppercase text. */
export function Eyebrow({ label, icon: Icon, dark = false }: EyebrowProps) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-md border px-3 py-1.5 text-[13px] font-semibold uppercase tracking-[0.12em] ${
        dark
          ? "border-white/20 bg-white/10 text-white"
          : "border-[#d4e4f7] bg-white text-[#091c3a]"
      }`}
    >
      {Icon && (
        <Icon
          aria-hidden="true"
          className={`h-4 w-4 ${dark ? "text-[#7dd3fc]" : "text-[#0066cc]"}`}
          strokeWidth={2}
        />
      )}
      {label}
    </span>
  );
}

interface SectionHeaderProps {
  eyebrow: string;
  icon?: LucideIcon;
  title: string;
  subtitle?: string;
  /** @deprecated Outlined watermark words were removed; prop kept so callers still compile. */
  watermark?: string;
  align?: "center" | "left";
  dark?: boolean;
  className?: string;
}

/**
 * One heading block for every section: outlined label, h2, optional lead.
 * Plain on purpose: no outlined watermark word, no decorative rules.
 */
export default function SectionHeader({
  eyebrow,
  icon,
  title,
  subtitle,
  align = "center",
  dark = false,
  className = "",
}: SectionHeaderProps) {
  const isCenter = align === "center";

  return (
    <div
      className={`${
        isCenter ? "mx-auto max-w-[760px] text-center" : "text-left"
      } ${className}`}
    >
      <div className="mb-4">
        <Eyebrow label={eyebrow} icon={icon} dark={dark} />
      </div>

      <h2
        className={`font-display text-balance text-[32px] font-bold leading-[1.1] tracking-[-0.02em] sm:text-[36px] lg:text-[40px] ${
          dark ? "text-white" : "text-[#091c3a]"
        }`}
      >
        {title}
      </h2>

      {subtitle && (
        <p
          className={`mt-4 text-pretty text-[17px] leading-[1.6] ${
            isCenter ? "mx-auto max-w-[60ch]" : "max-w-[60ch]"
          } ${dark ? "text-white/85" : "text-[#52647a]"}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
