"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ArrowDown } from "lucide-react";
import { BRAND } from "@/lib/data";
import { FAQ_CATEGORIES } from "@/lib/agencyPages";
import WorkPageShell from "../WorkPageShell";
import ContactCTA from "../ContactCTA";
import { ArrowRight } from "../Icons";

function FaqContent({ openBooking }: { openBooking: () => void }) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [openKey, setOpenKey] = useState<string>("fq-cultural-0");

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from(".fq-in", {
        y: 26,
        opacity: 0,
        duration: 0.78,
        stagger: 0.08,
        ease: "power3.out",
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <main ref={rootRef} className="w-full bg-black text-white">
      {/* HERO */}
      <section
        id="fq-hero"
        className="w-full border-b border-white/10"
        style={{ paddingTop: "calc(var(--nav-h) + 3.5rem)" }}
      >
        <div className="f3-container pb-16 md:pb-22">
          <nav
            aria-label="Breadcrumb"
            className="fq-in flex items-center gap-2 text-[13px] md:text-[14px] text-white/45 mb-12"
          >
            <Link href="/" className="hover:text-white transition-colors">
              Agency
            </Link>
            <span>›</span>
            <span className="text-white">FAQ</span>
          </nav>

          <h1 className="fq-in font-display-wide text-[clamp(2.3rem,5.4vw,5.1rem)] leading-[1.03] tracking-[-0.04em] text-white max-w-[14ch] [text-wrap:balance]">
            Frequently asked questions
          </h1>

          <div className="fq-in mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            <p className="text-[16px] md:text-[19px] leading-[1.52] text-white/55 max-w-[54ch]">
              Answers to what new clients ask most: how projects run, what they
              cost and where the agency fits best.
            </p>
            <button
              type="button"
              onClick={openBooking}
              className="inline-flex items-center gap-2 text-[15px] font-medium text-white hover:text-[#8d8bff] transition-colors cursor-pointer"
            >
              <span>Still stuck? Ask Hardy</span>
              <ArrowRight className="text-[#5553e2]" />
            </button>
          </div>
        </div>
      </section>

      {/* STICKY CONTACT CARD + 3 NUMBERED ACCORDION CATEGORIES */}
      <section id="fq-list" className="w-full py-20 md:py-28">
        <div className="f3-container grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Sticky Founder Contact Card */}
          <aside className="lg:col-span-4 lg:sticky lg:top-[calc(var(--nav-h)+2rem)]">
            <div className="rounded-[8px] border border-white/10 bg-[#0b0b0c] p-7 md:p-8">
              <div className="flex items-center gap-4 pb-6 border-b border-white/10">
                <img
                  src="/images/team-5.jpg"
                  alt="Hardy Sidhu"
                  className="w-14 h-14 rounded-full object-cover grayscale border border-white/15"
                />
                <div>
                  <div className="text-[16px] font-medium text-white">
                    Hardy Sidhu
                  </div>
                  <div className="text-[13px] text-white/45">
                    Founder &amp; CEO
                  </div>
                </div>
              </div>

              <h2 className="mt-6 text-[22px] md:text-[24px] leading-[1.2] tracking-[-0.025em] font-medium text-white">
                Got specifics to discuss?
              </h2>
              <p className="mt-3 text-[14px] md:text-[15px] leading-[1.58] text-white/55">
                Tell us what you’ve built, where it’s stuck and where it needs
                to go. We’ll come back with a clear scope, the right team and a
                plan to get there.
              </p>

              <div className="mt-7 flex flex-col gap-3">
                <button
                  type="button"
                  onClick={openBooking}
                  className="f3-btn-solid w-full justify-between"
                >
                  <span>Book a call</span>
                  <ArrowRight />
                </button>
                <a
                  href={`mailto:${BRAND.email}`}
                  className="text-center py-2.5 text-[14px] text-white/60 hover:text-white transition-colors"
                >
                  {BRAND.email}
                </a>
              </div>
            </div>
          </aside>

          {/* Accordion Categories */}
          <div className="lg:col-span-8 space-y-16 md:space-y-20">
            {FAQ_CATEGORIES.map((cat) => (
              <div key={cat.id} id={cat.id} className="fq-cat">
                <div className="flex items-baseline gap-4 pb-5 border-b border-white/15">
                  <span className="text-[14px] font-medium text-[#5553e2] tabular-nums">
                    {cat.number}
                  </span>
                  <h2 className="font-display-wide text-[clamp(1.6rem,2.8vw,2.3rem)] leading-none tracking-[-0.03em] text-white">
                    {cat.title}
                  </h2>
                </div>

                <div className="divide-y divide-white/10 border-b border-white/10">
                  {cat.items.map((item, idx) => {
                    const key = `${cat.id}-${idx}`;
                    const isOpen = openKey === key;
                    return (
                      <div key={key}>
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          onClick={() => setOpenKey(isOpen ? "" : key)}
                          className="w-full py-6 flex items-center justify-between gap-6 text-left group cursor-pointer"
                        >
                          <h3
                            className={`text-[18px] md:text-[20px] leading-[1.32] tracking-[-0.02em] font-medium transition-colors ${
                              isOpen
                                ? "text-white"
                                : "text-white/88 group-hover:text-white"
                            }`}
                          >
                            {item.question}
                          </h3>
                          <span
                            className={`w-9 h-9 rounded-full shrink-0 border flex items-center justify-center transition-all duration-300 ${
                              isOpen
                                ? "border-[#5553e2] bg-[#5553e2]/15 text-[#b4b3ff] rotate-180"
                                : "border-white/15 text-white/60 group-hover:border-white/40 group-hover:text-white"
                            }`}
                          >
                            <ArrowDown size={15} strokeWidth={1.7} />
                          </span>
                        </button>

                        <div
                          className="grid transition-all duration-300 ease-out"
                          style={{
                            gridTemplateRows: isOpen ? "1fr" : "0fr",
                            opacity: isOpen ? 1 : 0,
                          }}
                        >
                          <div className="overflow-hidden">
                            <p className="pb-6 pr-8 md:pr-14 text-[15px] md:text-[16px] leading-[1.65] text-white/58">
                              {item.answer}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactCTA onOpenBooking={openBooking} />
    </main>
  );
}

export default function FaqView() {
  return (
    <WorkPageShell>
      {({ openBooking }) => <FaqContent openBooking={openBooking} />}
    </WorkPageShell>
  );
}
