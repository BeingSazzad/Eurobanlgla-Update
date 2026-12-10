"use client";

import { PHONE_HREF, WHATSAPP_URL } from "@/config/contact";
import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Drawer, Dropdown, App as AntdApp } from "antd";
import {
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
import {
  ASSETS,
  WEBSITE_LANGUAGES,
} from "@/data/site";
import FlagSprite from "@/components/ui/FlagSprite";
import { KaabaIcon } from "@/components/ui/IslamicIcons";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import {
  setLanguage,
  SupportedLanguage,
} from "@/redux/slices/travelSlice";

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
  "flex min-h-14 w-full items-center gap-4 rounded-xl px-3 text-left text-[17px] text-white/90 transition-colors duration-200 hover:bg-white/10 hover:text-white focus-visible:outline-accent";
const DRAWER_ROW_ACTIVE = "bg-white/12 font-semibold !text-white";

/** Open or closed right now, by Paris time (Mon to Sat, 8:00 to 17:00). Only rendered inside the open drawer. */
function OpenStatus() {
  const now = new Date();
  const part = (type: Intl.DateTimeFormatPartTypes, options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Paris", ...options })
      .formatToParts(now)
      .find((p) => p.type === type)?.value ?? "";
  const weekday = part("weekday", { weekday: "short" });
  const hour = Number(part("hour", { hour: "2-digit", hourCycle: "h23" }));
  const open = weekday !== "Sun" && hour >= 8 && hour < 17;
  return (
    <div>
      <p className="flex items-center gap-2 text-[15px] font-semibold">
        <span aria-hidden="true" className={`h-2.5 w-2.5 rounded-full ${open ? "bg-success" : "bg-white/40"}`} />
        {open ? "Open now" : "Closed now"}
      </p>
      <p className="mt-1 text-[14px] text-white/70">Mon–Sat, 8:00 AM – 5:00 PM, Paris time</p>
    </div>
  );
}

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const language = useAppSelector((s) => s.travel.language);
  const { message } = AntdApp.useApp();

  const [moreOpen, setMoreOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Page-scroll plane: spring-smoothed so it trails the scroll slightly.
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, { stiffness: 50, damping: 20 });
  const planeX = useTransform(smooth, [0, 1], ["0%", "98%"]);

  const activeLang =
    WEBSITE_LANGUAGES.find((l) => l.code === language) ?? WEBSITE_LANGUAGES[0];

  const handleLanguageChange = (code: SupportedLanguage) => {
    dispatch(setLanguage(code));
    const chosen = WEBSITE_LANGUAGES.find((l) => l.code === code);
    if (chosen) {
      message.success(`Language switched to ${chosen.nativeName}`);
    }
  };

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
    <header
      className="fixed inset-x-0 top-0 z-50 h-[76px] backdrop-blur-[14px]"
      style={{
        backgroundImage:
          "linear-gradient(90deg, rgba(11, 40, 89, 0.96) 0%, rgba(15, 63, 138, 0.94) 55%, rgba(21, 88, 176, 0.94) 100%)",
      }}
    >
      <div className="mx-auto flex h-full max-w-[1304px] items-center justify-between gap-2 px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link
          href="/"
          className="group relative flex shrink-0 items-center gap-2.5 py-1 transition-opacity duration-200 hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          aria-label="Euro Bangla Travel home"
        >
          <span className="transition-transform duration-300 group-hover:scale-105 flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-full bg-white p-0.5 shadow-card ring-2 ring-white/35 sm:h-[50px] sm:w-[50px]">
            <img
              src={ASSETS.logoHeader}
              alt="Euro Bangla"
              className="h-full w-full rounded-full object-contain"
            />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-[18px] font-bold tracking-tight text-white sm:text-[20px]">
              Euro <span className="text-accent">Bangla</span>
            </span>
            {/* Part of the logo lockup: a quiet second line, so the name stays the first thing read */}
            <span className="mt-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/70">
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

        {/* Right Utility Controls */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          {/* Language Selector */}
          <Dropdown
            trigger={["click"]}
            menu={{
              selectedKeys: [language],
              items: WEBSITE_LANGUAGES.map((lang) => ({
                key: lang.code,
                label: (
                  <div className="flex items-center gap-2.5 py-0.5">
                    <FlagSprite flagIndex={lang.flagIndex} size="sm" />
                    <span className="font-semibold text-ink">
                      {lang.nativeName}
                    </span>
                    <span className="ml-auto text-[14px] sm:text-[13px] font-bold text-brand">
                      {lang.label}
                    </span>
                  </div>
                ),
                onClick: () => handleLanguageChange(lang.code),
              })),
            }}
          >
            <button
              type="button"
              aria-label="Select website language"
              className={`${NAV_LINK} min-h-11 sm:gap-2`}
            >
              <FlagSprite flagIndex={activeLang.flagIndex} size="sm" />
              <span>{activeLang.label}</span>
              <ChevronDown className="hidden h-3.5 w-3.5 opacity-80 sm:block" />
            </button>
          </Dropdown>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open mobile navigation menu"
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

      {/* Mobile Drawer: one list, icon on every row, current page marked, contact pinned to the bottom */}
      <Drawer
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        placement="right"
        size={380}
        closeIcon={null}
        title={null}
        styles={{
          wrapper: { maxWidth: "88vw" },
          header: { display: "none" },
          body: { backgroundColor: "#091c3a", padding: 0 },
        }}
      >
        <div className="flex h-full flex-col text-white">
          <div className="flex h-[76px] shrink-0 items-center justify-between border-b border-white/10 px-5">
            <span className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white p-0.5">
                <img src={ASSETS.logoHeader} alt="" className="h-full w-full rounded-full object-contain" />
              </span>
              <span className="font-display text-[18px] font-bold leading-none">
                Euro <span className="text-accent">Bangla</span> Travel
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

          <nav aria-label="Mobile navigation" className="min-h-0 flex-1 overflow-y-auto px-3 py-4">
            <ul className="flex flex-col">
              <li>
                <button
                  type="button"
                  onClick={() => scrollToSection("top")}
                  aria-current={pathname === "/" ? "page" : undefined}
                  className={`${DRAWER_ROW} ${pathname === "/" ? DRAWER_ROW_ACTIVE : ""}`}
                >
                  <Home aria-hidden="true" className="h-5 w-5 shrink-0 text-on-dark-muted" />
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
                      <Icon aria-hidden="true" className="h-5 w-5 shrink-0 text-on-dark-muted" />
                      {label}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <p className="mx-3 mb-1 mt-6 border-t border-white/10 pt-5 text-[14px] font-semibold text-on-dark-muted">More</p>
            <ul className="flex flex-col">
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
                      <Icon aria-hidden="true" className="h-5 w-5 shrink-0 text-on-dark-muted" />
                      {label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="shrink-0 border-t border-white/10 px-5 pb-6 pt-5">
            <OpenStatus />
            <div className="mt-4 grid grid-cols-2 gap-3">
              <a
                href={PHONE_HREF}
                className="btn btn-light px-3"
              >
                <Phone aria-hidden="true" className="h-4 w-4" />
                Call us
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost px-3"
              >
                <MessageCircle aria-hidden="true" className="h-4 w-4" />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </Drawer>
    </header>
  );
}
