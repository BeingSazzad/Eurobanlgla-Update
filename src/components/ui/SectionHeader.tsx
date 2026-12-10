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
      className={`type-label inline-flex items-center gap-2 rounded-md border px-3 py-1.5 ${
        dark
          ? "border-white/20 bg-white/10 text-white"
          : "border-line-strong bg-white text-ink"
      }`}
    >
      {Icon && (
        <Icon
          aria-hidden="true"
          className={`h-4 w-4 ${dark ? "text-accent" : "text-brand"}`}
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
  /** "h1" when the section is the whole page. */
  heading?: "h1" | "h2";
  subtitle?: string;
  align?: "center" | "left";
  dark?: boolean;
  className?: string;
}

/**
 * One heading block for every section: outlined label, h2, optional lead.
 * Plain on purpose: no decorative rules.
 */
export default function SectionHeader({
  eyebrow,
  icon,
  title,
  subtitle,
  align = "center",
  dark = false,
  className = "",
  heading: Heading = "h2",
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

      <Heading
        // Light pages (Contact, Gallery) keep the section-title size for their h1; only dark banners use type-h1
        className={`type-h2 font-display text-balance font-bold ${
          dark ?"text-white" : "text-ink"
        }`}
      >
        {title}
      </Heading>

      {subtitle && (
        <p
          className={`mt-4 text-pretty text-[17px] leading-[1.6] ${
            isCenter ? "mx-auto max-w-[60ch]" : "max-w-[60ch]"
          } ${dark ? "text-white/85" : "text-muted"}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
