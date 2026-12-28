"use client";

import React, { useEffect, useRef, useState } from "react";
import { MEGA_MENU } from "@/lib/data";
import { ArrowRight, BrandWordmark, PlusIcon } from "./Icons";

type MenuKey = "services" | "work" | "agency" | "industries" | null;

interface HeaderProps {
  onOpenBooking: () => void;
  onSelectCase?: (id: string) => void;
}

export default function Header({ onOpenBooking, onSelectCase }: HeaderProps) {
  const [openMenu, setOpenMenu] = useState<MenuKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState<MenuKey>(null);
  const [hidden, setHidden] = useState(false);
  const [pillStyle, setPillStyle] = useState<{ left: number; width: number; opacity: number }>({
    left: 0,
    width: 0,
    opacity: 0,
  });

  const navWrapRef = useRef<HTMLDivElement | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  const lastScrollY = useRef(0);

  // Hide header when scrolling down, slide back in when scrolling up
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      if (openMenu || mobileOpen) {
        setHidden(false);
        return;
      }
      if (y > 160 && y > lastScrollY.current + 6) {
        setHidden(true);
      } else if (y < lastScrollY.current - 6 || y < 80) {
        setHidden(false);
      }
      lastScrollY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [openMenu, mobileOpen]);

  // Escape key & scroll lock for mobile drawer
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const clearCloseTimer = () => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const scheduleClose = () => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setOpenMenu(null);
      setPillStyle((p) => ({ ...p, opacity: 0 }));
    }, 180);
  };

  const movePillTo = (el: HTMLElement | null) => {
    if (!el || !navWrapRef.current) return;
    const parentRect = navWrapRef.current.getBoundingClientRect();
    const rect = el.getBoundingClientRect();
    setPillStyle({
      left: rect.left - parentRect.left,
      width: rect.width,
      opacity: 1,
    });
  };

  const handleNavTriggerHover = (key: MenuKey, e: React.MouseEvent<HTMLElement>) => {
    clearCloseTimer();
    movePillTo(e.currentTarget);
    if (key) setOpenMenu(key);
    else setOpenMenu(null);
  };

  const navigateHash = (href: string) => {
    setOpenMenu(null);
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      {/* Backdrop scrim behind mega menu */}
      <div
        className="fixed inset-0 bg-black/60 transition-opacity duration-300"
        style={{
          zIndex: "var(--z-nav-backdrop)",
          opacity: openMenu ? 1 : 0,
          pointerEvents: openMenu ? "auto" : "none",
        }}
        onClick={() => setOpenMenu(null)}
        aria-hidden="true"
      />

      {/* Main Header */}
      <header
        className="fixed top-0 inset-x-0 bg-black/95 backdrop-blur-md hairline-b"
        style={{
          zIndex: mobileOpen ? 75 : 50,
          height: "var(--nav-h)",
          borderColor: openMenu ? "rgba(255,255,255,0.08)" : "rgba(255,255,255,0.04)",
          transform: hidden ? "translate3d(0, -100%, 0)" : "translate3d(0, 0, 0)",
          transition: "transform var(--motion-duration-nav-slide) var(--motion-ease-expo-out), border-color 250ms ease",
        }}
        onMouseLeave={scheduleClose}
      >
        <div className="f3-container h-full flex items-center justify-between gap-4">
          {/* Logo */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="f3-reveal text-white hover:opacity-80 transition-opacity shrink-0"
            style={{ "--rd": "150ms" } as React.CSSProperties}
            aria-label="Delta X Home"
          >
            <BrandWordmark className="text-[15px] lg:text-[16px]" />
          </a>

          {/* Desktop Center Navigation */}
          <nav
            ref={navWrapRef}
            className="hidden lg:flex items-center relative"
            aria-label="Primary"
            onMouseEnter={clearCloseTimer}
          >
            {/* Active sliding translucent pill highlight */}
            <div
              className="absolute top-0 bottom-0 rounded-full pointer-events-none"
              style={{
                left: pillStyle.left,
                width: pillStyle.width,
                opacity: pillStyle.opacity,
                backgroundColor: "var(--color-nav-pill)",
                transition:
                  "left 320ms var(--ease-hl), width 320ms var(--ease-hl), opacity 220ms ease",
              }}
              aria-hidden="true"
            />

            <button
              type="button"
              data-open={openMenu === "services"}
              onMouseEnter={(e) => handleNavTriggerHover("services", e)}
              onClick={() => navigateHash("#services")}
              className="f3-reveal relative z-10 h-[43px] px-5 rounded-full flex items-center gap-2 text-[16px] leading-[24px] tracking-[-0.32px] text-white cursor-pointer"
              style={{ "--rd": "300ms" } as React.CSSProperties}
            >
              What we do
              <PlusIcon className="text-[#5553e2]" />
            </button>

            <button
              type="button"
              data-open={openMenu === "work"}
              onMouseEnter={(e) => handleNavTriggerHover("work", e)}
              onClick={() => navigateHash("#work-v")}
              className="f3-reveal relative z-10 h-[43px] px-5 rounded-full flex items-center gap-2 text-[16px] leading-[24px] tracking-[-0.32px] text-white cursor-pointer"
              style={{ "--rd": "420ms" } as React.CSSProperties}
            >
              Work
              <PlusIcon className="text-[#5553e2]" />
            </button>

            <button
              type="button"
              data-open={openMenu === "agency"}
              onMouseEnter={(e) => handleNavTriggerHover("agency", e)}
              onClick={() => navigateHash("#who")}
              className="f3-reveal relative z-10 h-[43px] px-5 rounded-full flex items-center gap-2 text-[16px] leading-[24px] tracking-[-0.32px] text-white cursor-pointer"
              style={{ "--rd": "540ms" } as React.CSSProperties}
            >
              Agency
              <PlusIcon className="text-[#5553e2]" />
            </button>

            <button
              type="button"
              data-open={openMenu === "industries"}
              onMouseEnter={(e) => handleNavTriggerHover("industries", e)}
              onClick={() => setOpenMenu((m) => (m === "industries" ? null : "industries"))}
              className="f3-reveal relative z-10 h-[43px] px-5 rounded-full flex items-center gap-2 text-[16px] leading-[24px] tracking-[-0.32px] text-white cursor-pointer"
              style={{ "--rd": "660ms" } as React.CSSProperties}
            >
              Industries
            </button>

            <button
              type="button"
              onMouseEnter={(e) => handleNavTriggerHover(null, e)}
              onClick={() => navigateHash("#contact")}
              className="f3-reveal relative z-10 h-[43px] px-5 rounded-full flex items-center text-[16px] leading-[24px] tracking-[-0.32px] text-white cursor-pointer"
              style={{ "--rd": "780ms" } as React.CSSProperties}
            >
              Contact
            </button>
          </nav>

          {/* Desktop CTA & Mobile Menu Toggle */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onOpenBooking}
              className="f3-reveal !hidden lg:!inline-flex f3-btn-solid"
              style={{ "--rd": "920ms" } as React.CSSProperties}
            >
              <span>Book a call</span>
              <ArrowRight />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              data-open={mobileOpen}
              className="lg:hidden inline-flex items-center gap-2.5 h-10 px-4 rounded-full bg-white/6 border border-white/10 text-[15px] text-white cursor-pointer"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            >
              <span>{mobileOpen ? "Close" : "Menu"}</span>
              <PlusIcon className="text-[#5553e2]" />
            </button>
          </div>
        </div>

        {/* ================================================================
            DESKTOP MEGA MENU PANELS (clip-path reveal matching Format-3)
            ================================================================ */}
        {/* WHAT WE DO */}
        <div
          className="f3-mega-panel hidden lg:block absolute left-0 right-0 top-full bg-black border-b border-white/10 shadow-2xl"
          style={{ zIndex: "var(--z-menu-panel)" }}
          data-open={openMenu === "services"}
          onMouseEnter={clearCloseTimer}
        >
          <div className="f3-container py-10">
            <div className="grid grid-cols-3 gap-12">
              <div>
                <p className="text-[12px] uppercase tracking-[0.06em] text-white/40 mb-5">
                  What we create
                </p>
                <ul className="space-y-3.5">
                  {MEGA_MENU.whatWeCreate.map((item) => (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        onClick={(e) => {
                          e.preventDefault();
                          navigateHash(item.href);
                        }}
                        className="group flex items-start justify-between gap-3 py-1 hover:text-white transition-colors"
                      >
                        <div>
                          <div className="text-[16px] text-white font-medium flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#5553e2]" />
                            <span className="f3-underline-sweep">{item.label}</span>
                          </div>
                          <p className="text-[13px] text-white/45 mt-0.5 pl-3.5">{item.desc}</p>
                        </div>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="text-[12px] uppercase tracking-[0.06em] text-white/40 mb-5">
                  Our capabilities
                </p>
                <ul className="space-y-3.5">
                  {MEGA_MENU.capabilities.map((item) => (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        onClick={(e) => {
                          e.preventDefault();
                          navigateHash(item.href);
                        }}
                        className="group block py-1"
                      >
                        <div className="text-[16px] text-white font-medium flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#5553e2]" />
                          <span className="f3-underline-sweep">{item.label}</span>
                        </div>
                        <p className="text-[13px] text-white/45 mt-0.5 pl-3.5">{item.desc}</p>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="text-[12px] uppercase tracking-[0.06em] text-white/40 mb-5">
                  Who we partner with
                </p>
                <ul className="space-y-3.5">
                  {MEGA_MENU.partners.map((item) => (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        onClick={(e) => {
                          e.preventDefault();
                          navigateHash(item.href);
                        }}
                        className="group block py-1"
                      >
                        <div className="text-[16px] text-white font-medium flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#5553e2]" />
                          <span className="f3-underline-sweep">{item.label}</span>
                        </div>
                        <p className="text-[13px] text-white/45 mt-0.5 pl-3.5">{item.desc}</p>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          <div className="bg-[#0d0d0d] border-t border-white/10">
            <div className="f3-container py-5 flex items-center justify-between">
              <span className="text-[14px] text-white/60">
                Not sure which service fits your project?
              </span>
              <button
                type="button"
                onClick={() => navigateHash("#services")}
                className="text-[14px] text-white inline-flex items-center gap-2 hover:text-[#5553e2] transition-colors cursor-pointer"
              >
                All services <ArrowRight />
              </button>
            </div>
          </div>
        </div>

        {/* WORK */}
        <div
          className="f3-mega-panel hidden lg:block absolute left-0 right-0 top-full bg-black border-b border-white/10 shadow-2xl"
          style={{ zIndex: "var(--z-menu-panel)" }}
          data-open={openMenu === "work"}
          onMouseEnter={clearCloseTimer}
        >
          <div className="f3-container py-10 grid grid-cols-12 gap-10">
            <div className="col-span-4">
              <p className="text-[12px] uppercase tracking-[0.06em] text-white/40 mb-5">
                Work
              </p>
              <ul className="space-y-3">
                {MEGA_MENU.workLinks.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        navigateHash(item.href);
                      }}
                      className="text-[22px] text-white/85 hover:text-white transition-colors inline-flex items-center gap-2 group"
                    >
                      <span className="f3-underline-sweep">{item.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-span-8">
              <button
                type="button"
                onClick={() => {
                  setOpenMenu(null);
                  if (onSelectCase) onSelectCase("alpiq");
                  else navigateHash("#work-v");
                }}
                className="group w-full text-left grid grid-cols-12 bg-[#0d0d0d] rounded-[8px] overflow-hidden border border-white/10 hover:border-white/20 transition-colors cursor-pointer"
              >
                <div className="col-span-5 p-8 flex flex-col justify-between">
                  <div>
                    <span className="inline-block px-2.5 py-1 rounded-[4px] bg-[#f43d06] text-white text-[12px] font-medium mb-4">
                      Energy
                    </span>
                    <h4 className="text-[24px] leading-[1.2] font-medium text-white tracking-[-0.03em]">
                      Alpiq: a control layer for energy systems
                    </h4>
                  </div>
                  <span className="inline-flex items-center gap-2 text-[14px] text-[#5553e2] mt-6">
                    Read the case study <ArrowRight />
                  </span>
                </div>
                <div className="col-span-7 aspect-[16/10] overflow-hidden relative bg-[#141414]">
                  <img
                    src="/images/case-1.jpg"
                    alt="Alpiq energy control system preview"
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* AGENCY */}
        <div
          className="f3-mega-panel hidden lg:block absolute left-0 right-0 top-full bg-black border-b border-white/10 shadow-2xl"
          style={{ zIndex: "var(--z-menu-panel)" }}
          data-open={openMenu === "agency"}
          onMouseEnter={clearCloseTimer}
        >
          <div className="f3-container py-10 grid grid-cols-12 gap-10">
            <div className="col-span-3">
              <p className="text-[12px] uppercase tracking-[0.06em] text-white/40 mb-5">
                Agency
              </p>
              <ul className="space-y-3">
                {MEGA_MENU.agencyLinks.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        navigateHash(item.href);
                      }}
                      className="text-[19px] text-white/85 hover:text-white f3-underline-sweep"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-span-4 border-l border-white/10 pl-8">
              <p className="text-[12px] uppercase tracking-[0.06em] text-white/40 mb-5">
                Recent events
              </p>
              <ul className="space-y-4">
                {MEGA_MENU.recentEvents.map((ev) => (
                  <li key={ev.title} className="pb-3 border-b border-white/8 last:border-b-0">
                    <span className="text-[12px] text-white/40 block">{ev.date}</span>
                    <span className="text-[15px] text-white/90">{ev.title}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-span-5">
              <a
                href="#insights"
                onClick={(e) => {
                  e.preventDefault();
                  navigateHash("#insights");
                }}
                className="group block bg-[#0d0d0d] rounded-[8px] overflow-hidden border border-white/10"
              >
                <div className="aspect-[16/9] overflow-hidden bg-[#141414]">
                  <img
                    src="/images/insight-1.jpg"
                    alt="Craft is the new scarcity featured essay"
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="p-5 flex items-center justify-between gap-4">
                  <div>
                    <span className="text-[11px] uppercase tracking-[0.06em] text-[#5553e2]">
                      Featured Essay
                    </span>
                    <h4 className="text-[17px] text-white font-medium mt-0.5">
                      Craft is the new scarcity
                    </h4>
                  </div>
                  <ArrowRight className="text-white/60 group-hover:text-white" />
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* INDUSTRIES POPOVER */}
        <div
          className="f3-mega-panel hidden lg:block absolute left-1/2 -translate-x-1/2 top-full mt-2 w-[340px] bg-[#0d0d0d] border border-white/10 rounded-[8px] shadow-2xl p-6"
          style={{ zIndex: "var(--z-menu-panel)" }}
          data-open={openMenu === "industries"}
          onMouseEnter={clearCloseTimer}
        >
          <p className="text-[12px] uppercase tracking-[0.06em] text-white/40 mb-4">
            Industries we shape
          </p>
          <div className="grid grid-cols-1 gap-2">
            {MEGA_MENU.industries.map((ind) => (
              <button
                key={ind}
                type="button"
                onClick={() => navigateHash("#work-v")}
                className="text-left py-2 px-3 rounded-[4px] text-[15px] text-white/80 hover:text-white hover:bg-white/6 flex items-center justify-between transition-colors cursor-pointer"
              >
                <span>{ind}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#5553e2]/70" />
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* ================================================================
          MOBILE FULL-SCREEN MENU DRAWER (#sheet)
          ================================================================ */}
      <div
        className="lg:hidden fixed inset-0 bg-black flex flex-col justify-between transition-opacity duration-300"
        style={{
          zIndex: "var(--z-sheet)",
          paddingTop: "var(--nav-h)",
          opacity: mobileOpen ? 1 : 0,
          pointerEvents: mobileOpen ? "auto" : "none",
        }}
        aria-hidden={!mobileOpen}
      >
        <div className="flex-1 overflow-y-auto px-5 py-6">
          {(
            [
              {
                key: "services" as MenuKey,
                title: "What we do",
                items: MEGA_MENU.whatWeCreate.map((i) => ({ label: i.label, href: i.href })),
              },
              {
                key: "work" as MenuKey,
                title: "Work",
                items: MEGA_MENU.workLinks,
              },
              {
                key: "agency" as MenuKey,
                title: "Agency",
                items: MEGA_MENU.agencyLinks,
              },
              {
                key: "industries" as MenuKey,
                title: "Industries",
                items: MEGA_MENU.industries.map((label) => ({ label, href: "#work-v" })),
              },
            ] as const
          ).map((group) => {
            const isOpen = mobileAccordion === group.key;
            return (
              <div key={group.key} className="border-b border-white/10">
                <button
                  type="button"
                  data-open={isOpen}
                  aria-expanded={isOpen}
                  onClick={() => setMobileAccordion(isOpen ? null : group.key)}
                  className="w-full py-5 flex items-center justify-between text-left cursor-pointer"
                >
                  <PlusIcon className="text-[#5553e2] scale-125" />
                  <span className="font-display-wide text-[26px] text-white tracking-[-0.03em]">
                    {group.title}
                  </span>
                </button>
                <div
                  className="overflow-hidden transition-all duration-300 ease-out"
                  style={{ maxHeight: isOpen ? "420px" : "0px" }}
                >
                  <ul className="pb-5 space-y-3 text-right">
                    {group.items.map((sub) => (
                      <li key={sub.label}>
                        <button
                          type="button"
                          onClick={() => navigateHash(sub.href)}
                          className="text-[17px] text-white/70 hover:text-white cursor-pointer"
                        >
                          {sub.label}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}

          <div className="border-b border-white/10">
            <button
              type="button"
              onClick={() => navigateHash("#contact")}
              className="w-full py-5 flex items-center justify-between text-left cursor-pointer"
            >
              <ArrowRight className="text-[#5553e2] rotate-180" />
              <span className="font-display-wide text-[26px] text-white tracking-[-0.03em]">
                Contact
              </span>
            </button>
          </div>
        </div>

        <div className="p-5 border-t border-white/10 bg-black">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenBooking();
            }}
            className="w-full f3-btn-solid"
          >
            <span>Book a call</span>
            <ArrowRight />
          </button>
        </div>
      </div>
    </>
  );
}
