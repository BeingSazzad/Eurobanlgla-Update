"use client";

import React, { useState } from "react";
import { Drawer, Dropdown, App as AntdApp } from "antd";
import {
  ChevronDown,
  FileCheck2,
  Globe,
  HelpCircle,
  Home,
  Mail,
  Menu,
  Plane,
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
  SOUTH_ASIA_COUNTRIES,
  SUB_SAHARAN_COUNTRIES,
  WEBSITE_LANGUAGES,
} from "@/Mockdata";
import FlagSprite from "@/components/ui/FlagSprite";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import {
  openDestinationModal,
  setLanguage,
  SupportedLanguage,
} from "@/redux/slices/travelSlice";

// Smooth transition pill & sky-blue underline on hover.
const NAV_LINK =
  "relative inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-[14px] font-semibold text-white/95 transition-[color,background-color] duration-200 ease-out hover:bg-white/12 hover:text-white after:pointer-events-none after:absolute after:inset-x-3 after:bottom-[3px] after:h-[2px] after:rounded-full after:bg-brand-pink after:opacity-0 after:transition-opacity after:duration-200 hover:after:opacity-100";
const NAV_LINK_ACTIVE = "bg-white/10 text-white after:opacity-100";

export default function Header() {
  const dispatch = useAppDispatch();
  const language = useAppSelector((s) => s.travel.language);
  const { message } = AntdApp.useApp();

  const [destOpen, setDestOpen] = useState(false);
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
    setDestOpen(false);
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const destinationsMenu = (
    <div className="w-[540px] p-2">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <p className="mb-2 text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#0066cc]">
            South Asia (3)
          </p>
          <div className="space-y-1">
            {SOUTH_ASIA_COUNTRIES.map((c) => (
              <button
                key={c.slug}
                type="button"
                onClick={() => {
                  setDestOpen(false);
                  dispatch(openDestinationModal(c.slug));
                }}
                className="flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left text-sm font-semibold text-[#091c3a] transition hover:bg-[#fbf2fc] hover:text-[#1558b0]"
              >
                <FlagSprite flagIndex={c.flagIndex} size="sm" />
                <span>{c.name}</span>
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => scrollToSection("destinations")}
            className="mt-3 w-full rounded-xl bg-[#1558b0]/10 px-3 py-2 text-center text-xs font-bold text-[#0f3f8a] transition hover:bg-[#1558b0] hover:text-white"
          >
            View Route Map →
          </button>
        </div>

        <div>
          <p className="mb-2 text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#0066cc]">
            Sub-Saharan Africa (16)
          </p>
          <div className="grid grid-cols-2 gap-1">
            {SUB_SAHARAN_COUNTRIES.map((c) => (
              <button
                key={c.slug}
                type="button"
                onClick={() => {
                  setDestOpen(false);
                  dispatch(openDestinationModal(c.slug));
                }}
                className="flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-left text-xs font-semibold text-[#091c3a] transition hover:bg-[#fbf2fc] hover:text-[#1558b0]"
              >
                <FlagSprite flagIndex={c.flagIndex} size="sm" />
                <span className="truncate">{c.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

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
        <a
          href="#top"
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
            <span className="font-display text-[18px] font-extrabold tracking-tight text-white sm:text-[20px]">
              Euro <span className="text-[#7dd3fc]">Bangla</span>
            </span>
            <span className="mt-0.5 text-[9.5px] font-bold uppercase tracking-[0.12em] text-[#93c5fd]">
              Travel & Air Ticketing
            </span>
          </span>
        </a>

        {/* Primary Desktop Navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-1 lg:flex xl:gap-2"
        >
          <a href="#top" className={NAV_LINK}>
            <Home className="h-[16px] w-[16px] text-[#93c5fd]" />
            <span>Home</span>
          </a>

          {/* Mega menu opens on hover (and keyboard focus); opacity-only fade, no slide */}
          <div
            className="relative"
            onMouseEnter={() => setDestOpen(true)}
            onMouseLeave={() => setDestOpen(false)}
            onFocus={() => setDestOpen(true)}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                setDestOpen(false);
              }
            }}
            onKeyDown={(e) => {
              if (e.key === "Escape") setDestOpen(false);
            }}
          >
            <a
              href="#destinations"
              aria-haspopup="true"
              aria-expanded={destOpen}
              className={`${NAV_LINK} ${destOpen ? NAV_LINK_ACTIVE : ""}`}
            >
              <Globe className="h-[16px] w-[16px] text-[#93c5fd]" />
              <span>Our destinations</span>
              <ChevronDown className="h-4 w-4 text-white/85" />
            </a>

            <AnimatePresence>
              {destOpen && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  // pt-3 bridges the gap so the pointer can travel into the panel
                  className="absolute left-1/2 top-full z-50 -translate-x-1/2 pt-3"
                >
                  <div className="rounded-2xl border border-[#1558b0]/10 bg-white p-3 shadow-panel">
                    {destinationsMenu}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <a href="#formalities" className={NAV_LINK}>
            <FileCheck2 className="h-[16px] w-[16px] text-[#93c5fd]" />
            <span>Formalities</span>
          </a>

          <a href="#contact" className={NAV_LINK}>
            <Mail className="h-[16px] w-[16px] text-[#93c5fd]" />
            <span>Contact</span>
          </a>

          <a href="#faq" className={NAV_LINK}>
            <HelpCircle className="h-[16px] w-[16px] text-[#93c5fd]" />
            <span>FAQ</span>
          </a>
        </nav>

        {/* Right Utility Controls */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          {/* Blue Facebook Badge */}
          <a
            href="https://facebook.com/EuroBanglaTravels"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Euro Bangla Travels on Facebook"
            className="hidden h-[40px] w-[40px] items-center justify-center rounded-full bg-[#1877f2] shadow-card transition-[filter] duration-200 hover:brightness-110 sm:inline-flex"
          >
            <img
              src="/assets/figma/8a52422e-7ab4-40d6-b2e4-b4b63af67729.svg"
              alt=""
              className="h-[18px] w-[18px]"
            />
          </a>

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
                    <span className="ml-auto text-[11px] font-bold text-[#0066cc]">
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
              className="inline-flex h-[40px] items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 text-[13px] font-bold tracking-[0.04em] text-white transition hover:bg-white/18"
            >
              <FlagSprite flagIndex={activeLang.flagIndex} size="sm" />
              <span>{activeLang.label}</span>
              <ChevronDown className="h-3.5 w-3.5 opacity-80" />
            </button>
          </Dropdown>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open mobile navigation menu"
            className="inline-flex h-[42px] w-[42px] items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/20 lg:hidden"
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
          {[
            { label: "Home", id: "top" },
            { label: "Our agency (Paris)", id: "agencies" },
            { label: "Our destinations", id: "destinations" },
            { label: "Destination guides", id: "guides" },
            { label: "Formalities", id: "formalities" },
            { label: "Our values", id: "values" },
            { label: "Contact & Quote form", id: "contact" },
            { label: "FAQ", id: "faq" },
          ].map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => scrollToSection(link.id)}
              className="rounded-xl px-4 py-3 text-left text-[15px] font-semibold text-white/90 transition hover:bg-white/10 hover:text-white"
            >
              {link.label}
            </button>
          ))}
        </div>

        <div className="mt-6 rounded-2xl border border-white/15 bg-white/10 p-4 text-white">
          <p className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#93c5fd]">
            Open Monday to Saturday
          </p>
          <p className="mt-1 text-sm font-semibold">8:00 AM – 5:00 PM · Sunday closed</p>
          <a
            href="tel:+33960419487"
            className="mt-3 inline-flex w-full items-center justify-center rounded-full bg-white px-4 py-2.5 text-sm font-bold text-[#0f3f8a]"
          >
            Call +33 9 60 41 94 87
          </a>
        </div>
      </Drawer>
    </header>
  );
}
