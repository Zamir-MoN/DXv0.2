"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ChevronRight } from "lucide-react";
import { FULL_REVIEWS } from "@/lib/workPages";
import { ClutchStars } from "../Icons";
import WorkPageShell from "../WorkPageShell";
import ContactCTA from "../ContactCTA";

const REVIEW_FILTERS = [
  "All",
  "Energy",
  "AI",
  "Healthcare",
  "Media & entertainment",
  "SaaS",
  "iGaming",
  "Automotive",
  "Real estate",
];

export default function ReviewsView() {
  const [filter, setFilter] = useState("All");

  const visible = useMemo(() => {
    if (filter === "All") return FULL_REVIEWS;
    return FULL_REVIEWS.filter((r) => r.industry === filter);
  }, [filter]);

  return (
    <WorkPageShell>
      {({ openBooking, openCaseById }) => (
        <main className="relative w-full bg-black">
          {/* Hero */}
          <section className="relative pt-[calc(var(--nav-h)+56px)] md:pt-[calc(var(--nav-h)+88px)] pb-14 md:pb-20 border-b border-white/10">
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "radial-gradient(50% 55% at 78% 35%, rgba(85,83,226,0.14) 0%, rgba(0,0,0,0) 70%)",
              }}
              aria-hidden="true"
            />
            <div className="relative z-10 w-full max-w-[1920px] mx-auto px-5 sm:px-7 lg:px-10 xl:px-14">
              <nav
                aria-label="Breadcrumb"
                className="flex items-center gap-1.5 text-[13px] text-white/45 mb-6"
              >
                <Link href="/work" className="hover:text-white transition-colors">
                  Work
                </Link>
                <ChevronRight size={12} className="text-white/30" />
                <span className="text-white/85">Reviews</span>
              </nav>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
                <div className="lg:col-span-7">
                  <h1 className="font-display-wide text-white text-[clamp(2.5rem,5.4vw,5.1rem)] leading-[1.0] tracking-[-0.045em]">
                    In our clients’ own words
                  </h1>
                  <p className="mt-6 text-[16px] md:text-[18px] leading-[1.52] text-white/55 max-w-[50ch]">
                    What clients say about working with us. Every review comes
                    with the project behind it: what we did and what we delivered.
                  </p>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={openBooking}
                      className="f3-btn-solid h-12 px-6 text-[15px]"
                    >
                      <span>Start a project</span>
                      <ArrowRight size={16} />
                    </button>
                    <Link href="/#who" className="f3-btn-outline h-12 px-6 text-[15px]">
                      <span>About the agency</span>
                      <ArrowRight size={15} />
                    </Link>
                  </div>
                </div>

                {/* Highlight pull-quote + stats */}
                <div className="lg:col-span-5 rounded-[8px] border border-white/12 bg-[#0b0b0c] p-7 md:p-8 flex flex-col gap-6">
                  <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-white/10">
                    <div className="flex items-center gap-3">
                      <ClutchStars />
                      <span className="text-[14px] text-white font-medium">
                        5/5 on Clutch
                      </span>
                    </div>
                    <span className="text-[13px] text-white/50">
                      50+ Clients served
                    </span>
                  </div>
                  <blockquote className="text-[20px] md:text-[22px] leading-[1.35] text-white tracking-[-0.02em]">
                    “Brought UXD discipline to a team that was completely lacking
                    it.”
                  </blockquote>
                  <span className="text-[13px] text-white/50">
                    Chris Williams · President of Product, Bentkey Ventures
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* Filter pills + Reviews grid */}
          <section className="relative w-full bg-black py-16 md:py-24">
            <div className="w-full max-w-[1920px] mx-auto px-5 sm:px-7 lg:px-10 xl:px-14">
              <div className="flex flex-wrap items-center gap-2 mb-12 md:mb-16">
                {REVIEW_FILTERS.map((f) => {
                  const active = filter === f;
                  return (
                    <button
                      key={f}
                      type="button"
                      onClick={() => setFilter(f)}
                      className={`h-10 px-4 rounded-full text-[13px] md:text-[14px] transition-colors cursor-pointer ${
                        active
                          ? "bg-white text-black font-medium"
                          : "bg-white/[0.04] border border-white/10 text-white/70 hover:text-white hover:border-white/25"
                      }`}
                    >
                      {f}
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {visible.map((rv) => (
                  <article
                    key={rv.id}
                    className="rounded-[8px] border border-white/10 bg-[#0a0a0c] hover:border-white/20 transition-colors p-8 md:p-10 flex flex-col justify-between gap-8"
                  >
                    <div className="flex flex-col gap-6">
                      <div className="flex items-center justify-between gap-4">
                        <span className="px-2.5 py-1 rounded-[3px] bg-[#f43d06] text-white text-[11px] font-medium">
                          {rv.industry}
                        </span>
                        <span className="font-mono text-[13px] text-white/80">
                          {rv.rating} ★
                        </span>
                      </div>

                      <blockquote className="text-[21px] md:text-[25px] leading-[1.3] tracking-[-0.025em] text-white font-medium">
                        “{rv.quote}”
                      </blockquote>

                      <div className="flex items-center gap-3.5">
                        <img
                          src={rv.portrait}
                          alt={rv.author}
                          className="w-11 h-11 rounded-full object-cover object-top bg-[#1a1a1a]"
                        />
                        <div>
                          <div className="text-[15px] font-medium text-white">
                            {rv.author}
                          </div>
                          <div className="text-[13px] text-white/50">
                            {rv.role}, {rv.company}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="pt-6 border-t border-white/10 flex flex-col gap-4">
                      <div>
                        <span className="text-[11px] uppercase tracking-[0.06em] text-white/40 block mb-1.5">
                          What we did
                        </span>
                        <p className="text-[14px] leading-[1.55] text-white/60">
                          {rv.whatWeDid}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                        <div className="flex flex-wrap gap-1.5">
                          {rv.deliverables.map((d) => (
                            <span
                              key={d}
                              className="px-2.5 py-1 rounded-[4px] bg-white/[0.05] border border-white/10 text-[12px] text-white/75"
                            >
                              {d}
                            </span>
                          ))}
                        </div>

                        <button
                          type="button"
                          onClick={() => openCaseById(rv.caseId)}
                          className="inline-flex items-center gap-1 text-[13px] text-[#5553e2] hover:text-white transition-colors cursor-pointer"
                        >
                          <span>View project</span>
                          <ArrowUpRight size={14} />
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              {/* From the room highlight */}
              <div className="mt-16 md:mt-24 rounded-[10px] border border-white/12 bg-[#0d0d10] p-10 md:p-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-4">
                  <span className="text-[12px] uppercase tracking-[0.1em] text-[#5553e2] block mb-2">
                    From the room
                  </span>
                  <h2 className="text-[22px] md:text-[26px] font-medium text-white tracking-[-0.025em]">
                    Team integration after project Kick-Off
                  </h2>
                </div>
                <p className="lg:col-span-8 text-[20px] md:text-[26px] leading-[1.38] text-white/85 tracking-[-0.02em]">
                  “Delta X felt embedded inside our stand-ups within 48 hours.
                  No handoff decks, no waiting — just senior product thinking
                  landing straight in production.”
                </p>
              </div>
            </div>
          </section>

          <ContactCTA onOpenBooking={openBooking} />
        </main>
      )}
    </WorkPageShell>
  );
}
