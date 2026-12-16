"use client";

import { PHONE_HREF, WHATSAPP_URL } from "@/config/contact";
import { HOURS, OPEN_NOW, officeStatus } from "@/lib/openingHours";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Check,
  ChevronDown,
  Home,
  Images,
  LayoutGrid,
  Menu,
  MessageCircle,
  MessageSquare,
  MoonStar,
  Phone,
  Plane,
  Stamp,
  Users,
  X,
} from "lucide-react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { ASSETS, WEBSITE_LANGUAGES, type WebsiteLanguage } from "@/data/site";
import { KaabaIcon } from "@/components/ui/IslamicIcons";
import FlagSprite from "@/components/ui/FlagSprite";

// One hover cue: a soft pill. Light focus ring, since the global blue one vanishes on this bar.
const NAV_LINK =
  "inline-flex items-center gap-1.5 rounded-full whitespace-nowrap px-2.5 py-2 text-[15px] font-normal xl:px-3 xl:text-[16px] text-white/95 transition-[color,background-color] duration-200 ease-out hover:bg-white/12 hover:text-white focus-visible:outline-accent [&_svg]:transition-transform [&_svg]:duration-300 motion-safe:[&:hover_svg]:-translate-y-0.5";
const NAV_LINK_ACTIVE = "bg-white/12 text-white";

const SERVICE_LINKS = [
  { label: "Hajj", href: "/hajj-umrah#hajj", Icon: KaabaIcon },
  { label: "Umrah", href: "/hajj-umrah#umrah", Icon: MoonStar },
  { label: "Visa", href: "/visa", Icon: Stamp },
] as const;
const MORE_ITEMS = [
  { label: "About us", href: "/about", Icon: Users },
  { label: "Gallery", href: "/gallery", Icon: Images },
] as const;

const DRAWER_ROW =
  "group flex min-h-11 w-full items-center gap-3 rounded-xl border border-transparent px-3 text-left text-[16px] font-medium text-white/85 transition-[background,border-color,color,transform] duration-200 hover:translate-x-0.5 hover:border-white/10 hover:bg-white/[0.06] hover:text-white focus-visible:outline-accent active:scale-[0.99]";
const DRAWER_ROW_ACTIVE = "!border-sky-300/15 !bg-gradient-to-r !from-blue-500/20 !to-sky-400/[0.06] !font-semibold !text-white shadow-[inset_2px_0_0_#60a5fa]";

/** Open or closed right now, by Paris time. Only rendered once the menu opens. */
function OpenStatus() {
  const open = officeStatus() === OPEN_NOW;
  return (
    <div>
      <p className="flex items-center gap-2 text-[15px] font-semibold">
        <span aria-hidden="true" className={`h-2.5 w-2.5 rounded-full ${open ? "bg-success" : "bg-white/40"}`} />
        {open ? "Open now" : "Closed now"}
      </p>
      <p className="mt-0.5 text-[13px] text-white/70">{HOURS}</p>
    </div>
  );
}

/**
 * The language switcher that sits at the right of the header bar. Plain React rather than
 * antd's Dropdown, so the bar stays antd-free and light on every page; closes on an outside
 * click, Escape or focus leaving it.
 */
function LanguageSwitcher() {
  const [language, setLanguage] = useState<WebsiteLanguage>("en");
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const active = WEBSITE_LANGUAGES.find((lang) => lang.code === language) ?? WEBSITE_LANGUAGES[0];

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: MouseEvent) => {
      if (!wrapRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div
      ref={wrapRef}
      className="relative shrink-0"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOpen(false);
      }}
    >
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`Website language: ${active.nativeName}`}
        onClick={() => setOpen((prev) => !prev)}
        className={`${NAV_LINK} min-h-11 gap-2`}
      >
        <FlagSprite flagIndex={active.flagIndex} size="sm" />
        <span>{active.label}</span>
        <ChevronDown
          className={`hidden h-3.5 w-3.5 opacity-80 transition-transform duration-200 sm:block ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="absolute right-0 top-full z-50 pt-3"
          >
            <ul
              role="menu"
              aria-label="Website language"
              className="w-[200px] rounded-2xl border border-line-strong bg-white p-2 shadow-panel"
            >
              {WEBSITE_LANGUAGES.map((lang) => {
                const selected = lang.code === language;
                return (
                  <li key={lang.code} role="none">
                    <button
                      type="button"
                      role="menuitemradio"
                      aria-checked={selected}
                      onClick={() => {
                        setLanguage(lang.code);
                        setOpen(false);
                      }}
                      className={`flex min-h-[40px] w-full items-center gap-2.5 rounded-md px-3 text-left text-[14px] font-semibold transition-colors duration-200 hover:bg-tint hover:text-brand ${
                        selected ? "text-brand" : "text-ink"
                      }`}
                    >
                      <FlagSprite flagIndex={lang.flagIndex} size="sm" />
                      <span>{lang.nativeName}</span>
                      <span className="ml-auto text-[12px] font-bold uppercase tracking-wide text-muted">
                        {lang.label}
                      </span>
                      {selected && <Check className="h-4 w-4 shrink-0 text-brand" />}
                    </button>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();

  const [moreOpen, setMoreOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Lock body scroll and close on Escape while the mobile drawer is open.
  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  // Page-scroll plane: spring-smoothed so it trails the scroll slightly.
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, { stiffness: 50, damping: 20 });
  const planeX = useTransform(smooth, [0, 1], ["0%", "98%"]);

  const scrollToSection = (id: string) => {
    setMoreOpen(false);
    setMobileOpen(false);
    if (pathname !== "/") {
      router.push(id === "top" ? "/" : `/#${id}`);
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <header
        className="fixed inset-x-0 top-0 z-[60] h-16 sm:h-[76px] backdrop-blur-[14px]"
      style={{
        backgroundImage:
          "linear-gradient(90deg, rgba(11, 40, 89, 0.96) 0%, rgba(15, 63, 138, 0.94) 55%, rgba(21, 88, 176, 0.94) 100%)",
      }}
    >
      {/* On desktop a three-column grid (brand, navigation, controls), so the navigation sits in the middle of the page */}
      <div className="mx-auto flex h-full max-w-[1304px] items-center justify-between gap-2 px-4 sm:px-6 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:px-8">
        {/* Brand Logo */}
        <Link
          href="/"
          className="group relative flex shrink-0 items-center gap-2.5 min-[375px]:gap-3 justify-self-start py-1 transition-opacity duration-200 hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          aria-label="Euro Bangla Travel home"
        >
          <span className="size-10 shrink-0 rounded-full bg-white p-0.5 shadow-card ring-2 ring-white/35 min-[375px]:size-11 sm:size-12">
            <img
              src={ASSETS.logoHeader}
              alt=""
              className="size-full rounded-full object-contain"
            />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display whitespace-nowrap text-[17px] font-bold leading-tight tracking-tight text-white min-[375px]:text-[21px] sm:text-[22px]">
              Euro <span className="text-accent">Bangla</span>
            </span>
            {/* The space keeps the text "Euro Bangla Travel", inside the link's label; a flex column does not render it */}
            {" "}
            {/* Part of the logo lockup: a quiet second line, so the name stays the first thing read */}
            <span className="mt-0.5 text-[9px] font-semibold uppercase tracking-[0.23em] text-sky-100/80">
              Travel
            </span>
          </span>
        </Link>

        {/* Primary Desktop Navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-1 lg:flex xl:gap-2"
        >
          <Link href="/" className={NAV_LINK}>
            <Home className="hidden h-[16px] w-[16px] text-accent xl:block" />
            <span>Home</span>
          </Link>

          {SERVICE_LINKS.map(({ label, href, Icon }) => (
            <Link key={label} href={href} className={NAV_LINK}>
              <Icon className="hidden h-[16px] w-[16px] text-accent xl:block" />
              <span>{label}</span>
            </Link>
          ))}

          <Link href="/contact" className={NAV_LINK}>
            <MessageSquare className="hidden h-[16px] w-[16px] text-accent xl:block" />
            <span>Contact</span>
          </Link>

          <div
            className="relative"
            onMouseEnter={() => setMoreOpen(true)}
            onMouseLeave={() => setMoreOpen(false)}
            onFocus={() => setMoreOpen(true)}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                setMoreOpen(false);
              }
            }}
            onKeyDown={(e) => {
              if (e.key === "Escape") setMoreOpen(false);
            }}
          >
            <button
              type="button"
              aria-haspopup="true"
              aria-expanded={moreOpen}
              onClick={() => setMoreOpen((prev) => !prev)}
              className={`${NAV_LINK} ${moreOpen ? NAV_LINK_ACTIVE : ""}`}
            >
              <LayoutGrid className="hidden h-[16px] w-[16px] text-accent xl:block" />
              <span>More</span>
              <ChevronDown className="h-4 w-4 text-white/85" />
            </button>

            <AnimatePresence>
              {moreOpen && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  className="absolute left-1/2 top-full z-50 -translate-x-1/2 pt-3"
                >
                  <div className="w-[205px] rounded-2xl border border-line-strong bg-white p-2 shadow-panel">
                    {MORE_ITEMS.map(({ label, href, Icon }) => (
                      <Link
                        key={label}
                        href={href}
                        onClick={() => setMoreOpen(false)}
                        className="flex min-h-[40px] w-full items-center gap-2.5 rounded-md px-3 text-left text-[14px] font-semibold text-ink transition-colors duration-200 hover:bg-tint hover:text-brand"
                      >
                        <Icon className="h-4 w-4 shrink-0 text-brand" />
                        <span>{label}</span>
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </nav>

        {/* Right column: language switcher, plus the menu trigger below lg. justify-self-end keeps
            it against the right edge while the navigation stays centred */}
        <div className="flex shrink-0 items-center gap-1 justify-self-end sm:gap-2">
          <LanguageSwitcher />

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open mobile navigation menu"
            aria-haspopup="dialog"
            aria-expanded={mobileOpen}
            className="btn btn-icon btn-ghost lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Scroll-progress flight path: dotted line on the header's bottom edge, plane follows page scroll */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px]"
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(147, 197, 253, 0.7) 0.9px, transparent 1.3px)",
            backgroundSize: "7px 2px",
            backgroundRepeat: "repeat-x",
          }}
        />
        {/* Rail stops one plane-width short of the edge, so 98% never clips */}
        <div className="absolute inset-y-0 left-1 right-5">
          <motion.div style={{ x: planeX }} className="h-full w-full">
            <Plane
              className="-mt-[7px] h-4 w-4 rotate-45 text-accent-strong drop-shadow-card"
              fill="currentColor"
              strokeWidth={1}
            />
          </motion.div>
        </div>
      </div>

      </header>

      {/* Mobile Drawer: rendered as a sibling outside <header> so backdrop-filter never traps fixed height */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-[100] lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-[2px]"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-y-0 right-0 flex h-dvh w-[360px] max-w-[90vw] flex-col border-l border-white/10 bg-[#091c3a] text-white shadow-2xl"
              style={{
                backgroundImage:
                  "radial-gradient(ellipse at 100% 100%, rgba(31, 111, 190, 0.22), transparent 38%), radial-gradient(circle at 115% 92%, transparent 0 90px, rgba(125, 211, 252, 0.10) 91px 92px, transparent 93px 125px, rgba(125, 211, 252, 0.06) 126px 127px, transparent 128px 160px, rgba(125, 211, 252, 0.04) 161px 162px, transparent 163px), radial-gradient(ellipse at top right, rgba(30, 100, 190, 0.19), transparent 45%), linear-gradient(160deg, #0d2344 0%, #091c3a 65%)",
              }}
            >
              <div className="flex h-16 shrink-0 items-center justify-between border-b border-white/10 px-5">
                <span className="flex items-center gap-2.5">
                  <span className="size-10 shrink-0 rounded-full bg-white p-0.5">
                    <img src={ASSETS.logoHeader} alt="" className="size-full rounded-full object-contain" />
                  </span>
                  <span className="flex flex-col leading-none">
                    <span className="font-display text-[19px] font-bold leading-tight tracking-tight">
                      Euro <span className="text-accent">Bangla</span>
                    </span>
                    <span className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.2em] text-sky-100/85">
                      Travel
                    </span>
                  </span>
                </span>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="btn btn-icon btn-ghost"
                >
                  <X aria-hidden="true" className="h-5 w-5" />
                </button>
              </div>

              <nav aria-label="Mobile navigation" className="min-h-0 flex-1 overflow-y-auto px-4 py-4">
                <p className="mb-2 px-1 text-[10px] font-bold uppercase tracking-[0.18em] text-sky-200/65">
                  Explore
                </p>
                <ul className="flex flex-col gap-0.5">
                  <li>
                    <button
                      type="button"
                      onClick={() => scrollToSection("top")}
                      aria-current={pathname === "/" ? "page" : undefined}
                      className={`${DRAWER_ROW} ${pathname === "/" ? DRAWER_ROW_ACTIVE : ""}`}
                    >
                      <span className="grid size-8 shrink-0 place-items-center text-sky-300 transition-colors group-hover:text-white">
                        <Home aria-hidden="true" className="size-[18px]" />
                      </span>
                      Home
                    </button>
                  </li>
                  {[...SERVICE_LINKS, { label: "Contact", href: "/contact", Icon: MessageSquare }].map(({ label, href, Icon }) => {
                    const current = !href.includes("#") && (pathname === href || pathname.startsWith(`${href}/`));
                    return (
                      <li key={label}>
                        <Link
                          href={href}
                          onClick={() => setMobileOpen(false)}
                          aria-current={current ? "page" : undefined}
                          className={`${DRAWER_ROW} ${current ? DRAWER_ROW_ACTIVE : ""}`}
                        >
                          <span className="grid size-8 shrink-0 place-items-center text-sky-300 transition-colors group-hover:text-white">
                            <Icon aria-hidden="true" className="size-[18px]" />
                          </span>
                          {label}
                        </Link>
                      </li>
                    );
                  })}
                </ul>

                <p className="mx-1 mb-2 mt-5 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-sky-200/65">
                  <span>More</span>
                  <span aria-hidden="true" className="h-px flex-1 bg-white/10" />
                </p>
                <ul className="flex flex-col gap-0.5">
                  {MORE_ITEMS.map(({ label, href, Icon }) => {
                    const current = pathname === href;
                    return (
                      <li key={label}>
                        <Link
                          href={href}
                          onClick={() => setMobileOpen(false)}
                          aria-current={current ? "page" : undefined}
                          className={`${DRAWER_ROW} ${current ? DRAWER_ROW_ACTIVE : ""}`}
                        >
                          <span className="grid size-8 shrink-0 place-items-center text-sky-300 transition-colors group-hover:text-white">
                            <Icon aria-hidden="true" className="size-[18px]" />
                          </span>
                          {label}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              <div className="shrink-0 border-t border-white/10 bg-gradient-to-b from-white/[0.035] to-transparent px-5 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3">
                <OpenStatus />
                <div className="mt-2.5 grid grid-cols-2 gap-2">
                  <a href={PHONE_HREF} className="btn btn-light px-3 text-[14px]">
                    <Phone aria-hidden="true" className="h-4 w-4" />
                    Call us
                  </a>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-ghost px-3 text-[14px]"
                  >
                    <MessageCircle aria-hidden="true" className="h-4 w-4" />
                    WhatsApp
                  </a>
                </div>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
