"use client";

import { useState, type ComponentType } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Drawer, Dropdown, App as AntdApp } from "antd";
import {
  BookOpen,
  ChevronDown,
  Globe,
  Home,
  Images,
  LayoutGrid,
  Luggage,
  Menu,
  MessageSquare,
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
  DESTINATIONS,
  WEBSITE_LANGUAGES,
} from "@/Mockdata";
import CountryFlag from "@/components/ui/CountryFlag";
import FlagSprite from "@/components/ui/FlagSprite";
import { KaabaIcon } from "@/components/ui/IslamicIcons";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import {
  openDestinationModal,
  setFormalitiesStep,
  setLanguage,
  updateContactField,
  SupportedLanguage,
} from "@/redux/slices/travelSlice";

// One hover cue: a soft pill. Light focus ring, since the global blue one vanishes on this bar.
const NAV_LINK =
  "inline-flex items-center gap-1.5 rounded-full whitespace-nowrap px-2.5 py-2 text-[15px] font-normal xl:px-3 xl:text-[16px] text-white/95 transition-[color,background-color] duration-200 ease-out hover:bg-white/12 hover:text-white focus-visible:outline-[#7dd3fc]";
const NAV_LINK_ACTIVE = "bg-white/12 text-white";

const SERVICES = ["Hajj & Umrah", "Visa"] as const;
const SERVICE_ICONS: Record<(typeof SERVICES)[number], ComponentType<{ className?: string }>> = {
  "Hajj & Umrah": KaabaIcon,
  Visa: Stamp,
};
const MORE_ITEMS = [
  { label: "About us", id: "specialist", Icon: Users },
  { label: "Gallery", href: "/gallery", Icon: Images },
  { label: "Blog", id: "guides", Icon: BookOpen },
] as const;
const serviceEnquiry = (service: string) => `I would like information about ${service}.`;

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const language = useAppSelector((s) => s.travel.language);
  const enquiry = useAppSelector((s) => s.travel.contactForm.message);
  const { message } = AntdApp.useApp();

  const [destOpen, setDestOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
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
    setDestOpen(false);
    setServicesOpen(false);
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

  // Visa has its own guide on the page; Hajj & Umrah opens the enquiry form.
  const openService = (service: (typeof SERVICES)[number]) => {
    setServicesOpen(false);
    if (service === "Visa") {
      dispatch(setFormalitiesStep(2));
      scrollToSection("formalities");
      return;
    }
    // Never overwrite a message the visitor typed themselves.
    if (!enquiry || SERVICES.some((s) => enquiry === serviceEnquiry(s))) {
      dispatch(updateContactField({ message: serviceEnquiry(service) }));
    }
    scrollToSection("contact");
  };

  const destinationsMenu = (
    <div className="w-[420px] p-2">
      <p className="mb-2 px-2.5 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#0066cc]">
        Destinations ({DESTINATIONS.length})
      </p>
      <div className="grid grid-cols-2 gap-1">
        {DESTINATIONS.map((c) => (
          <button
            key={c.slug}
            type="button"
            onClick={() => {
              setDestOpen(false);
              dispatch(openDestinationModal(c.slug));
            }}
            className="flex min-h-[40px] items-center gap-2.5 rounded-md px-2.5 text-left text-[14px] font-semibold text-[#091c3a] transition-colors duration-200 hover:bg-[#f0f7ff] hover:text-[#0066cc]"
          >
            <CountryFlag flag={c.flag} size="sm" />
            <span className="truncate">{c.name}</span>
          </button>
        ))}
      </div>
      <button
        type="button"
        onClick={() => scrollToSection("guides")}
        className="mt-2 flex min-h-[40px] w-full items-center justify-center rounded-md bg-[#f0f7ff] text-[14px] font-semibold text-[#0f3f8a] transition-colors duration-200 hover:bg-[#0066cc] hover:text-white"
      >
        See all country guides
      </button>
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
            <span className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#93c5fd]">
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
            <Link
              href="/#destinations"
              aria-haspopup="true"
              aria-expanded={destOpen}
              className={`${NAV_LINK} ${destOpen ? NAV_LINK_ACTIVE : ""}`}
            >
              <Globe className="hidden h-[16px] w-[16px] text-[#bae6fd] xl:block" />
              <span>Our destinations</span>
              <ChevronDown className="h-4 w-4 text-white/85" />
            </Link>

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

          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
            onFocus={() => setServicesOpen(true)}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                setServicesOpen(false);
              }
            }}
            onKeyDown={(e) => {
              if (e.key === "Escape") setServicesOpen(false);
            }}
          >
            <Link
              href="/#packages"
              aria-haspopup="true"
              aria-expanded={servicesOpen}
              className={`${NAV_LINK} ${servicesOpen ? NAV_LINK_ACTIVE : ""}`}
            >
              <Luggage className="hidden h-[16px] w-[16px] text-[#bae6fd] xl:block" />
              <span>Services</span>
              <ChevronDown className="h-4 w-4 text-white/85" />
            </Link>

            <AnimatePresence>
              {servicesOpen && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  className="absolute left-1/2 top-full z-50 -translate-x-1/2 pt-3"
                >
                  <div className="w-[205px] rounded-2xl border border-[#1558b0]/10 bg-white p-2 shadow-panel">
                    {SERVICES.map((service) => {
                      const Icon = SERVICE_ICONS[service];
                      return (
                        <button
                          key={service}
                          type="button"
                          onClick={() => openService(service)}
                          className="flex min-h-[40px] w-full items-center gap-2.5 rounded-md px-3 text-left text-[14px] font-semibold text-[#091c3a] transition-colors duration-200 hover:bg-[#f0f7ff] hover:text-[#0066cc]"
                        >
                          <Icon className="h-5 w-5 shrink-0 text-[#0066cc]" />
                          <span>{service}</span>
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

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
                    <span className="ml-auto text-[12px] font-bold text-[#0066cc]">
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
            { label: "Our destinations", id: "destinations" },
          ].map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => scrollToSection(link.id)}
              className="rounded-xl px-4 py-3 text-left text-[16px] font-normal text-white/90 transition hover:bg-white/10 hover:text-white"
            >
              {link.label}
            </button>
          ))}
          <p className="px-4 pt-2 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#93c5fd]">
            Services
          </p>
          {SERVICES.map((service) => {
            const Icon = SERVICE_ICONS[service];
            return (
              <button
                key={service}
                type="button"
                onClick={() => openService(service)}
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-left text-[16px] font-normal text-white/90 transition hover:bg-white/10 hover:text-white"
              >
                <Icon className="h-5 w-5 shrink-0 text-[#93c5fd]" />
                {service}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => scrollToSection("contact")}
            className="rounded-xl px-4 py-3 text-left text-[16px] font-normal text-white/90 transition hover:bg-white/10 hover:text-white"
          >
            Contact
          </button>
          <p className="px-4 pt-2 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#93c5fd]">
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
          <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#93c5fd]">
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
