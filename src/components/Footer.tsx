"use client";

import React, { useState } from "react";
import { BRAND, MEGA_MENU, OFFICES } from "@/lib/data";
import { ArrowRight, ArrowUp, CountryFlag, PlusIcon } from "./Icons";

interface FooterProps {
  onOpenBooking: () => void;
}

/** Graphic vector award marks matching the Format-3 footer strip */
function FooterAwardBadges() {
  return (
    <div className="flex flex-wrap lg:flex-nowrap items-center justify-start lg:justify-between gap-7 md:gap-8 lg:gap-10">
      {/* Webby Award Winner circular seal */}
      <svg
        width="54"
        height="54"
        viewBox="0 0 64 64"
        fill="none"
        aria-label="Webby Award Winner"
        className="shrink-0 opacity-95 hover:opacity-100 transition-opacity"
      >
        <circle cx="32" cy="32" r="29" stroke="white" strokeWidth="1.4" />
        <circle cx="32" cy="32" r="22" stroke="white" strokeWidth="1" strokeDasharray="2 2.2" />
        <path
          d="M20 34c2.8-6 6.2-10 12-10s9.2 4 12 10c-2.6 4.5-6.6 7-12 7s-9.4-2.5-12-7Z"
          stroke="white"
          strokeWidth="1.6"
        />
        <circle cx="32" cy="32.5" r="3.5" fill="white" />
        <text x="32" y="13" textAnchor="middle" fill="white" fontSize="5.2" fontWeight="700" letterSpacing="0.8">
          WEBBY
        </text>
        <text x="32" y="55" textAnchor="middle" fill="white" fontSize="5" fontWeight="600" letterSpacing="0.8">
          WINNER
        </text>
      </svg>

      {/* Elite Business Top 50 */}
      <div className="shrink-0 flex flex-col items-start text-white leading-none select-none opacity-95 hover:opacity-100 transition-opacity">
        <div className="flex items-center gap-1.5">
          <span className="text-[32px] font-bold tracking-[-0.06em] leading-none">100</span>
          <div className="flex flex-col text-[7px] uppercase tracking-[0.04em] leading-[1.15] text-white/90">
            <span className="font-semibold">elitebusiness</span>
            <span className="font-bold">TOP SME</span>
            <span>BUSINESSES</span>
          </div>
        </div>
        <span className="mt-1 w-full bg-white text-black text-[8px] font-bold tracking-[0.14em] text-center py-[2px] px-1">
          TOP 50
        </span>
      </div>

      {/* Elite Business 100 */}
      <div className="shrink-0 flex flex-col items-center text-white leading-none select-none opacity-95 hover:opacity-100 transition-opacity">
        <span className="text-[6.5px] font-semibold tracking-[0.02em] text-white/85 mb-0.5">
          elitebusiness
        </span>
        <span className="text-[28px] font-bold tracking-[-0.06em] leading-[0.9]">100</span>
        <span className="text-[5.5px] uppercase tracking-[0.06em] text-white/75 mt-1 text-center leading-tight">
          2025 WINNER
        </span>
      </div>

      {/* Global Agency Awards */}
      <div className="shrink-0 relative px-2.5 py-1.5 border border-white/60 text-white leading-none select-none opacity-95 hover:opacity-100 transition-opacity">
        <span className="absolute -top-[5px] left-1/2 -translate-x-1/2 bg-black px-1 text-[7px] tracking-[0.18em] font-semibold">
          GLOBAL
        </span>
        <span className="block text-[19px] font-normal tracking-[-0.03em] leading-[0.96] text-center">
          Agency
          <br />
          Awards
        </span>
      </div>

      {/* BIMA 100 with signature yellow bracket */}
      <div className="shrink-0 flex items-center gap-2 select-none opacity-95 hover:opacity-100 transition-opacity">
        <svg width="34" height="34" viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <path d="M2 2H34V11H11V34H2V2Z" fill="#F5B800" />
        </svg>
        <span className="text-[24px] tracking-[-0.03em] leading-none text-white">
          <span className="font-bold">BIMA</span>
          <span className="font-light text-white/85">100</span>
        </span>
      </div>
    </div>
  );
}

export default function Footer({ onOpenBooking }: FooterProps) {
  const [openAcc, setOpenAcc] = useState<string | null>(null);

  const linkGroups = [
    {
      title: "What we create",
      links: MEGA_MENU.whatWeCreate.map((i) => ({ label: i.label, href: i.href })),
    },
    {
      title: "Our capabilities",
      links: MEGA_MENU.capabilities.map((i) => ({ label: i.label, href: i.href })),
    },
    {
      title: "Who we partner with",
      links: MEGA_MENU.partners.map((i) => ({ label: i.label, href: i.href })),
    },
    {
      title: "Delta X",
      links: [
        { label: "About", href: "/about" },
        { label: "Case studies", href: "/work" },
        { label: "Clients", href: "/work/clients" },
        { label: "Process", href: "/work/process" },
      ],
    },
    {
      title: "More",
      links: [
        { label: "Laboratory", href: "/laboratory" },
        { label: "Reviews", href: "/work/reviews" },
        { label: "Events", href: "/events" },
        { label: "FAQs", href: "/faq" },
        { label: "Insights", href: "/insights" },
      ],
    },
    {
      title: "Follow us",
      links: [
        { label: "LinkedIn", href: "#contact" },
        { label: "Instagram", href: "#contact" },
        { label: "Behance", href: "#work-v" },
        { label: "Clutch", href: "#testimonials" },
      ],
    },
  ];

  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer
      id="footer"
      className="relative w-full bg-black text-white pt-24 md:pt-32 lg:pt-36 overflow-hidden"
    >
      <div className="w-full max-w-[1920px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-14">
        {/* Top 2-column grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12 pb-16 md:pb-20">
          {/* Left column: Headline, CTAs, Offices */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-12">
            <div>
              <h2 className="text-[24px] md:text-[26px] leading-[1.2] tracking-[-0.03em] font-medium text-white max-w-[23ch]">
                Every detail is a decision. Make sure it’s the right one.
              </h2>
              <p className="mt-4 text-[14px] leading-[1.52] text-white/45 max-w-[40ch]">
                That’s what we do. Delta X is an independent digital product
                agency in London and Banská Bystrica, with people all around the
                globe.
              </p>
            </div>

            {/* Direct CTA / Email — clean open layout with bottom hairline only */}
            <div className="flex flex-col gap-10">
              <div className="grid grid-cols-2 gap-6 pb-8 border-b border-white/10 max-w-[440px]">
                <div>
                  <span className="text-[13px] text-white/45 block mb-2.5">
                    Let’s talk
                  </span>
                  <button
                    type="button"
                    onClick={onOpenBooking}
                    className="text-[15px] font-medium text-white inline-flex items-center gap-2 hover:text-[#5553e2] transition-colors cursor-pointer"
                  >
                    Book an intro <ArrowRight />
                  </button>
                </div>
                <div>
                  <span className="text-[13px] text-white/45 block mb-2.5">
                    Send email
                  </span>
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="text-[15px] font-medium text-white hover:text-[#5553e2] transition-colors f3-underline-sweep"
                  >
                    {BRAND.email}
                  </a>
                </div>
              </div>

              {/* Offices */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-[460px]">
                {OFFICES.map((office) => (
                  <div key={office.city} className="flex flex-col gap-2">
                    <div className="flex items-center gap-2 text-[14px] font-medium text-white/85">
                      <CountryFlag code={office.flag} />
                      <span>{office.city}</span>
                    </div>
                    <p className="text-[14px] leading-[1.48] text-white/90 max-w-[20ch]">
                      {office.address}
                    </p>
                    <a
                      href={office.mapUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-[13px] text-white/50 hover:text-white mt-1.5 transition-colors"
                    >
                      Get directions <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right column: 3x2 links desktop / accordions mobile-tablet + Graphic Award Badges */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-14">
            {/* Desktop 3x2 Grid */}
            <div className="hidden lg:grid grid-cols-3 gap-x-10 gap-y-12">
              {linkGroups.map((group) => (
                <div key={group.title}>
                  <h3 className="text-[13px] text-white/45 mb-5 font-normal">
                    {group.title}
                  </h3>
                  <ul className="space-y-3">
                    {group.links.map((link) => (
                      <li key={link.label}>
                        <a
                          href={link.href}
                          className="text-[15px] leading-[1.35] tracking-[-0.015em] text-white hover:text-white/75 transition-colors"
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Mobile/Tablet Accordion Groups (with purple + icon) */}
            <div className="lg:hidden border-t border-white/10">
              {linkGroups.map((group) => {
                const isOpen = openAcc === group.title;
                return (
                  <div key={group.title} className="border-b border-white/10">
                    <button
                      type="button"
                      data-open={isOpen}
                      aria-expanded={isOpen}
                      onClick={() => setOpenAcc(isOpen ? null : group.title)}
                      className="w-full py-4 flex items-center justify-between text-left cursor-pointer"
                    >
                      <span className="text-[15px] font-medium text-white">
                        {group.title}
                      </span>
                      <PlusIcon className="text-[#5553e2]" />
                    </button>
                    <div
                      className="overflow-hidden transition-all duration-300"
                      style={{ maxHeight: isOpen ? "280px" : "0px" }}
                    >
                      <ul className="pb-4 space-y-2.5">
                        {group.links.map((link) => (
                          <li key={link.label}>
                            <a
                              href={link.href}
                              className="text-[14px] text-white/65 hover:text-white"
                            >
                              {link.label}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Real graphic award seals strip matching reference */}
            <div className="pt-4">
              <FooterAwardBadges />
            </div>
          </div>
        </div>

        {/* Legal Bar: Copyright + Privacy policy together on left, Back to top on right */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 py-6 border-t border-white/10 text-[13px] text-white/45">
          <div className="flex flex-wrap items-center gap-x-8 gap-y-2">
            <span>
              © {BRAND.year} {BRAND.name}. All rights reserved.
            </span>
            <a href="#contact" className="hover:text-white transition-colors">
              Privacy policy
            </a>
          </div>
          <button
            type="button"
            onClick={scrollTop}
            className="inline-flex items-center gap-1.5 text-white hover:text-[#5553e2] transition-colors cursor-pointer"
          >
            Back to top <ArrowUp />
          </button>
        </div>
      </div>

      {/* Giant crisp bright-white intentionally bottom-cropped DELTA-X wordmark */}
      <div className="w-full overflow-hidden pt-2 select-none pointer-events-none flex justify-center">
        <span
          className="font-display-wide text-white uppercase whitespace-nowrap text-center block leading-[0.74] tracking-[-0.04em] translate-y-[24%]"
          style={{ fontSize: "clamp(4.8rem, 17.5vw, 19rem)" }}
        >
          DELTA-X
        </span>
      </div>
    </footer>
  );
}
