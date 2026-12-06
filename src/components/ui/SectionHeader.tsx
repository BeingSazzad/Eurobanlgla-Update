import React from "react";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  /** @deprecated Outlined watermark words were removed; prop kept so callers still compile. */
  watermark?: string;
  align?: "center" | "left";
  dark?: boolean;
  className?: string;
}

/**
 * One heading block for every section: small label, h2, optional lead.
 * Plain on purpose: no outlined watermark word, no decorative rules.
 */
export default function SectionHeader({
  eyebrow,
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
      <p
        className={`mb-3 text-[13px] font-semibold uppercase tracking-[0.12em] ${
          dark ? "text-[#93c5fd]" : "text-[#0066cc]"
        }`}
      >
        {eyebrow}
      </p>

      <h2
        className={`font-display text-balance text-[32px] font-extrabold leading-[1.1] tracking-[-0.02em] sm:text-[40px] lg:text-[48px] ${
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
