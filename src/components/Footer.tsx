"use client";

import React, { useState } from "react";
import { BRAND, FOOTER_AWARDS, MEGA_MENU, OFFICES } from "@/lib/data";
import { ArrowRight, ArrowUp, BrandWordmark, CountryFlag, PlusIcon } from "./Icons";

interface FooterProps {
  onOpenBooking: () => void;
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
        { label: "About", href: "#who" },
        { label: "Case studies", href: "#work-v" },
        { label: "Clients", href: "#hero" },
        { label: "Process", href: "#services" },
      ],
    },
    {
      title: "More",
      links: [
        { label: "Laboratory", href: "#to-white" },
        { label: "Reviews", href: "#testimonials" },
        { label: "Events", href: "#insights" },
        { label: "Insights", href: "#insights" },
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
      className="relative w-full bg-black text-white pt-32 md:pt-40 overflow-hidden"
    >
      <div className="f3-container">
        {/* Top 2-column grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12 pb-16">
          {/* Left column: Headline, CTAs, Offices */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-10">
            <div>
              <h2 className="text-[22px] md:text-[24px] leading-[1.2] tracking-[-0.72px] font-medium text-white max-w-[24ch]">
                Every detail is a decision. Make sure it’s the right one.
              </h2>
              <p className="mt-4 text-[14px] leading-[1.5] text-white/50 max-w-[42ch]">
                Senior strategy, design, and engineering under one roof for
                ambitious products worldwide.
              </p>
            </div>

            {/* Direct CTA / Email */}
            <div className="grid grid-cols-2 gap-6 py-7 border-t border-b border-white/10">
              <div>
                <span className="text-[12px] text-white/40 block mb-2">
                  Let’s talk
                </span>
                <button
                  type="button"
                  onClick={onOpenBooking}
                  className="text-[15px] text-white inline-flex items-center gap-2 hover:text-[#5553e2] transition-colors cursor-pointer"
                >
                  Book an intro <ArrowRight />
                </button>
              </div>
              <div>
                <span className="text-[12px] text-white/40 block mb-2">
                  Send email
                </span>
                <a
                  href={`mailto:${BRAND.email}`}
                  className="text-[15px] text-white hover:text-[#5553e2] transition-colors f3-underline-sweep"
                >
                  {BRAND.email}
                </a>
              </div>
            </div>

            {/* Offices */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {OFFICES.map((office) => (
                <div key={office.city} className="flex flex-col gap-2">
                  <div className="flex items-center gap-2 text-[14px] font-medium text-white">
                    <CountryFlag code={office.flag} />
                    <span>{office.city}</span>
                  </div>
                  <p className="text-[13px] leading-[1.45] text-white/45">
                    {office.address}
                  </p>
                  <a
                    href={office.mapUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-[13px] text-white/70 hover:text-white mt-1"
                  >
                    Get directions <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Right column: 3x2 links desktop / accordions mobile-tablet + Award strip */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-12">
            {/* Desktop 3x2 Grid */}
            <div className="hidden lg:grid grid-cols-3 gap-x-8 gap-y-10">
              {linkGroups.map((group) => (
                <div key={group.title}>
                  <h3 className="text-[12px] uppercase tracking-[0.06em] text-white/40 mb-4">
                    {group.title}
                  </h3>
                  <ul className="space-y-2.5">
                    {group.links.map((link) => (
                      <li key={link.label}>
                        <a
                          href={link.href}
                          className="text-[14px] leading-[16.8px] tracking-[-0.28px] text-white/85 hover:text-white f3-underline-sweep"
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
                      style={{ maxHeight: isOpen ? "260px" : "0px" }}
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

            {/* Footer awards badge strip — single crisp row on desktop */}
            <div className="flex flex-wrap lg:flex-nowrap items-center gap-2.5 pt-6 border-t border-white/10">
              {FOOTER_AWARDS.map((aw) => (
                <span
                  key={aw}
                  className="text-[11px] uppercase tracking-[0.05em] text-white/45 border border-white/12 px-2.5 py-1.5 rounded-[4px] whitespace-nowrap"
                >
                  {aw}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Legal Bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 py-6 border-t border-white/10 text-[13px] text-white/45">
          <span>
            © {BRAND.year} {BRAND.name}. All rights reserved.
          </span>
          <div className="flex items-center gap-6">
            <a href="#contact" className="hover:text-white transition-colors">
              Privacy policy
            </a>
            <button
              type="button"
              onClick={scrollTop}
              className="inline-flex items-center gap-1.5 text-white hover:text-[#5553e2] transition-colors cursor-pointer"
            >
              Back to top <ArrowUp />
            </button>
          </div>
        </div>
      </div>

      {/* Giant intentionally bottom-cropped DELTA X wordmark */}
      <div className="w-full overflow-hidden mt-4 select-none pointer-events-none flex justify-center">
        <BrandWordmark className="text-[clamp(4.2rem,14.5vw,14rem)] leading-[0.78] text-white/[0.08] translate-y-[18%]" />
      </div>
    </footer>
  );
}
