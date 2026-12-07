"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Drawer, Dropdown, App as AntdApp } from "antd";
import {
  BookOpen,
  ChevronDown,
  Home,
  Images,
  LayoutGrid,
  Menu,
  MessageSquare,
  MoonStar,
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
} from "@/Mockdata";
import FlagSprite from "@/components/ui/FlagSprite";
import { KaabaIcon } from "@/components/ui/IslamicIcons";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import {
  setLanguage,
  SupportedLanguage,
} from "@/redux/slices/travelSlice";

// One hover cue: a soft pill. Light focus ring, since the global blue one vanishes on this bar.
const NAV_LINK =
  "inline-flex items-center gap-1.5 rounded-full whitespace-nowrap px-2.5 py-2 text-[15px] font-normal xl:px-3 xl:text-[16px] text-white/95 transition-[color,background-color] duration-200 ease-out hover:bg-white/12 hover:text-white focus-visible:outline-[#7dd3fc]";
const NAV_LINK_ACTIVE = "bg-white/12 text-white";

const SERVICE_LINKS = [
  { label: "Hajj", href: "/hajj-umrah#hajj", Icon: KaabaIcon },
  { label: "Umrah", href: "/hajj-umrah#umrah", Icon: MoonStar },
  { label: "Visa", href: "/visa", Icon: Stamp },
] as const;
const MORE_ITEMS = [
  { label: "About us", href: "/about", Icon: Users },
  { label: "Gallery", href: "/gallery", Icon: Images },
  { label: "Blog", id: "guides", Icon: BookOpen },
] as const;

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
          className="group relative flex shrink-0 items-center gap-2.5 py-1 transition-opacity duration-200 hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7dd3fc]"
          aria-label="Euro Bangla Home"
        >
          <span className="flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-full bg-white p-0.5 shadow-card ring-2 ring-white/35 transition-transform duration-300 group-hover:scale-105 sm:h-[50px] sm:w-[50px]">
            <img
              src={ASSETS.logoHeader}
              alt="Euro Bangla"
              className="h-full w-full rounded-full object-contain"
            />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-[18px] font-bold tracking-tight text-white sm:text-[20px]">
              Euro <span className="text-[#7dd3fc]">Bangla</span>
            </span>
            {/* Part of the logo lockup, so it may sit below the 12px text minimum */}
            <span className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.04em] text-[#93c5fd] sm:tracking-[0.12em]">
              Travel & Air Ticketing
            </span>
          </span>
        </Link>

        {/* Primary Desktop Navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-1 lg:flex xl:gap-2"
        >
          <Link href="/" className={NAV_LINK}>
            <Home className="hidden h-[16px] w-[16px] text-[#bae6fd] xl:block" />
            <span>Home</span>
          </Link>

          {SERVICE_LINKS.map(({ label, href, Icon }) => (
            <Link key={label} href={href} className={NAV_LINK}>
              <Icon className="hidden h-[16px] w-[16px] text-[#bae6fd] xl:block" />
              <span>{label}</span>
            </Link>
          ))}

          <Link href="/#contact" className={NAV_LINK}>
            <MessageSquare className="hidden h-[16px] w-[16px] text-[#bae6fd] xl:block" />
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
              <LayoutGrid className="hidden h-[16px] w-[16px] text-[#bae6fd] xl:block" />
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
                  <div className="w-[205px] rounded-2xl border border-[#1558b0]/10 bg-white p-2 shadow-panel">
                    {MORE_ITEMS.map((item) => {
                      const Icon = item.Icon;
                      if ("href" in item) {
                        return (
                          <Link
                            key={item.label}
                            href={item.href}
                            onClick={() => setMoreOpen(false)}
                            className="flex min-h-[40px] w-full items-center gap-2.5 rounded-md px-3 text-left text-[14px] font-semibold text-[#091c3a] transition-colors duration-200 hover:bg-[#f0f7ff] hover:text-[#0066cc]"
                          >
                            <Icon className="h-4 w-4 shrink-0 text-[#0066cc]" />
                            <span>{item.label}</span>
                          </Link>
                        );
                      }
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => scrollToSection(item.id)}
                          className="flex min-h-[40px] w-full items-center gap-2.5 rounded-md px-3 text-left text-[14px] font-semibold text-[#091c3a] transition-colors duration-200 hover:bg-[#f0f7ff] hover:text-[#0066cc]"
                        >
                          <Icon className="h-4 w-4 shrink-0 text-[#0066cc]" />
                          <span>{item.label}</span>
                        </button>
                      );
                    })}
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
                    <span className="font-semibold text-[#091c3a]">
                      {lang.nativeName}
                    </span>
                    <span className="ml-auto text-[14px] sm:text-[12px] font-bold text-[#0066cc]">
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
              className="inline-flex h-11 items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-2.5 sm:gap-2 sm:px-3.5 text-[14px] sm:text-[13px] font-bold tracking-[0.04em] text-white transition hover:bg-white/18"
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
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/20 lg:hidden"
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
              className="-mt-[7px] h-4 w-4 rotate-45 text-brand-pink drop-shadow-card"
              fill="currentColor"
              strokeWidth={1}
            />
          </motion.div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <Drawer
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        placement="right"
        size="default"
        closeIcon={<X className="h-5 w-5 text-white" />}
        styles={{
          header: {
            backgroundColor: "#091c3a",
            borderBottom: "1px solid rgba(255,255,255,0.12)",
          },
          body: { backgroundColor: "#091c3a", padding: "20px" },
        }}
        title={<span className="font-display font-bold text-white">Euro Bangla Travels</span>}
      >
        <div className="flex flex-col gap-2">
          <button
            type="button"
            onClick={() => scrollToSection("top")}
            className="rounded-xl px-4 py-3 text-left text-[16px] font-normal text-white/90 transition hover:bg-white/10 hover:text-white"
          >
            Home
          </button>
          {SERVICE_LINKS.map(({ label, href, Icon }) => (
            <Link
              key={label}
              href={href}
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-3 rounded-xl px-4 py-3 text-left text-[16px] font-normal text-white/90 transition hover:bg-white/10 hover:text-white"
            >
              <Icon className="h-5 w-5 shrink-0 text-[#93c5fd]" />
              {label}
            </Link>
          ))}
          <button
            type="button"
            onClick={() => scrollToSection("contact")}
            className="rounded-xl px-4 py-3 text-left text-[16px] font-normal text-white/90 transition hover:bg-white/10 hover:text-white"
          >
            Contact
          </button>
          <p className="px-4 pt-2 text-[14px] sm:text-[12px] font-semibold uppercase tracking-[0.12em] text-[#93c5fd]">
            More
          </p>
          {MORE_ITEMS.map((item) =>
            "href" in item ? (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-4 py-3 text-left text-[16px] font-normal text-white/90 transition hover:bg-white/10 hover:text-white"
              >
                {item.label}
              </Link>
            ) : (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className="rounded-xl px-4 py-3 text-left text-[16px] font-normal text-white/90 transition hover:bg-white/10 hover:text-white"
              >
                {item.label}
              </button>
            ),
          )}
        </div>

        <div className="mt-6 rounded-2xl border border-white/15 bg-white/10 p-4 text-white">
          <p className="text-[14px] sm:text-[12px] font-semibold uppercase tracking-[0.12em] text-[#93c5fd]">
            Open Monday to Saturday
          </p>
          <p className="mt-1 text-sm font-semibold">8:00 AM – 5:00 PM · Sunday closed</p>
          <a
            href="tel:+33960419487"
            className="mt-3 inline-flex min-h-[48px] w-full items-center justify-center rounded-md bg-white px-6 text-[15px] font-semibold text-[#0f3f8a]"
          >
            Call +33 9 60 41 94 87
          </a>
        </div>
      </Drawer>
    </header>
  );
}
