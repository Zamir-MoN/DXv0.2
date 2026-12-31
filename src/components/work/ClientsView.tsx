"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ChevronRight } from "lucide-react";
import { CLIENT_CATEGORIES } from "@/lib/workPages";
import WorkPageShell from "../WorkPageShell";
import Testimonials from "../Testimonials";
import ContactCTA from "../ContactCTA";

export default function ClientsView() {
  return (
    <WorkPageShell>
      {({ openBooking, openCase, openCaseById }) => (
        <main className="relative w-full bg-black">
          {/* Hero */}
          <section className="relative min-h-[76svh] flex flex-col justify-between pt-[calc(var(--nav-h)+56px)] bg-black">
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "radial-gradient(50% 55% at 75% 40%, rgba(85,83,226,0.14) 0%, rgba(0,0,0,0) 70%)",
              }}
              aria-hidden="true"
            />
            <div className="relative z-10 flex-1 flex flex-col justify-end w-full max-w-[1920px] mx-auto px-5 sm:px-7 lg:px-10 xl:px-14 pb-14 md:pb-16">
              <nav
                aria-label="Breadcrumb"
                className="flex items-center gap-1.5 text-[13px] text-white/45 mb-6"
              >
                <Link href="/work" className="hover:text-white transition-colors">
                  Work
                </Link>
                <ChevronRight size={12} className="text-white/30" />
                <span className="text-white/85">Clients</span>
              </nav>

              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
                <div className="max-w-[680px]">
                  <h1 className="font-display-wide text-white text-[clamp(2.5rem,5.4vw,5.1rem)] leading-[1.0] tracking-[-0.045em]">
                    Many industries. One standard.
                  </h1>
                  <p className="mt-6 text-[16px] md:text-[18px] leading-[1.52] text-white/55">
                    39 products launched for 31 companies. These are the sectors
                    we know best.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={openBooking}
                    className="f3-btn-solid h-12 px-6 text-[15px]"
                  >
                    <span>Start a project</span>
                    <ArrowRight size={16} />
                  </button>
                  <Link href="/work" className="f3-btn-outline h-12 px-6 text-[15px]">
                    <span>See our work</span>
                    <ArrowRight size={15} />
                  </Link>
                </div>
              </div>
            </div>

            {/* Inline In numbers strip */}
            <div className="relative z-10 bg-[#0b0b0c] border-t border-white/[0.06]">
              <div className="w-full max-w-[1920px] mx-auto px-5 sm:px-7 lg:px-10 xl:px-14 py-8">
                <span className="block text-[13px] text-white/45 mb-5">
                  In numbers
                </span>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-5">
                  {[
                    { value: "39", label: "products launched" },
                    { value: "8", label: "industries" },
                    { value: "$100M+", label: "raised by clients" },
                    { value: "5/5", label: "on Clutch" },
                  ].map((s) => (
                    <div key={s.label} className="flex items-baseline gap-3">
                      <span className="text-[28px] md:text-[34px] text-white leading-none tracking-[-0.03em] tabular-nums">
                        {s.value}
                      </span>
                      <span className="text-[13px] md:text-[14px] text-white/50">
                        {s.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Quick-jump 12-industry index pills */}
          <section className="relative w-full bg-black py-12 border-b border-white/10">
            <div className="w-full max-w-[1920px] mx-auto px-5 sm:px-7 lg:px-10 xl:px-14 flex flex-wrap gap-2.5">
              {CLIENT_CATEGORIES.map((cat) => (
                <a
                  key={cat.num}
                  href={`#cl-cat-${cat.num}`}
                  className="inline-flex items-center gap-2 h-10 px-4 rounded-full bg-white/[0.04] border border-white/10 hover:border-white/30 hover:text-white text-[13px] text-white/80 transition-colors"
                >
                  <span>{cat.name}</span>
                  <span className="font-mono text-[11px] text-[#5553e2]">
                    {cat.count}
                  </span>
                </a>
              ))}
            </div>
          </section>

          {/* 12 Numbered Industry Showcase Bands */}
          <section className="relative w-full bg-black">
            {CLIENT_CATEGORIES.map((cat) => (
              <div
                key={cat.num}
                id={`cl-cat-${cat.num}`}
                className="border-b border-white/10 py-14 md:py-20 scroll-mt-[var(--nav-h)]"
              >
                <div className="w-full max-w-[1920px] mx-auto px-5 sm:px-7 lg:px-10 xl:px-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  <div className="lg:col-span-4 flex flex-col gap-4">
                    <div className="flex items-baseline gap-4">
                      <span className="font-mono text-[13px] text-[#5553e2]">
                        {cat.num}
                      </span>
                      <h2 className="font-display-wide text-[24px] md:text-[30px] leading-[1.1] tracking-[-0.03em] text-white">
                        {cat.name}
                      </h2>
                    </div>
                    <div className="flex flex-wrap gap-2 pl-8">
                      {cat.clients.map((cl) => (
                        <span
                          key={cl}
                          className="text-[13px] text-white/55 px-2.5 py-1 rounded-[4px] bg-white/[0.04] border border-white/8"
                        >
                          {cl}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {cat.outcomes.map((o) => (
                      <div
                        key={`${cat.num}-${o.label}`}
                        className="rounded-[6px] bg-[#0a0a0c] border border-white/8 hover:border-white/18 transition-colors p-6 flex flex-col justify-between gap-6"
                      >
                        <div>
                          <div className="font-display-wide text-[32px] md:text-[36px] leading-none tracking-[-0.03em] text-white tabular-nums">
                            {o.metric}
                          </div>
                          <p className="text-[14px] text-white/55 mt-2">
                            {o.label}
                          </p>
                        </div>
                        {o.caseId ? (
                          <button
                            type="button"
                            onClick={() => openCaseById(o.caseId)}
                            className="inline-flex w-fit items-center gap-1 text-[13px] text-[#5553e2] hover:text-white transition-colors cursor-pointer"
                          >
                            <span>{o.action}</span>
                            <ArrowUpRight size={14} />
                          </button>
                        ) : (
                          <Link
                            href={o.href}
                            className="inline-flex w-fit items-center gap-1 text-[13px] text-[#5553e2] hover:text-white transition-colors"
                          >
                            <span>{o.action}</span>
                            <ArrowUpRight size={14} />
                          </Link>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </section>

          <Testimonials onSelectCase={openCase} />
          <ContactCTA onOpenBooking={openBooking} />
        </main>
      )}
    </WorkPageShell>
  );
}
