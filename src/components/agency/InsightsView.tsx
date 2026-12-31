"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { X } from "lucide-react";
import {
  ALL_INSIGHTS,
  ARCHIVE_INSIGHTS,
  FEATURED_INSIGHTS,
  InsightArticle,
  InsightCategory,
} from "@/lib/agencyPages";
import WorkPageShell from "../WorkPageShell";
import ContactCTA from "../ContactCTA";
import { ArrowRight } from "../Icons";

type FilterValue = "All" | InsightCategory;

const FILTER_ORDER: FilterValue[] = ["All", "Perspective", "Press", "DX Talks"];

function InsightsContent({ openBooking }: { openBooking: () => void }) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [filter, setFilter] = useState<FilterValue>("All");
  const [activeArticle, setActiveArticle] = useState<InsightArticle | null>(null);

  const counts = useMemo(() => {
    const map: Record<FilterValue, number> = {
      All: ALL_INSIGHTS.length,
      Perspective: 0,
      Press: 0,
      "DX Talks": 0,
    };
    for (const a of ALL_INSIGHTS) map[a.category] += 1;
    return map;
  }, []);

  const visibleFeatured = useMemo(() => {
    if (filter === "All") return FEATURED_INSIGHTS;
    return FEATURED_INSIGHTS.filter((a) => a.category === filter);
  }, [filter]);

  const visibleArchive = useMemo(() => {
    const list =
      filter === "All"
        ? ARCHIVE_INSIGHTS
        : ARCHIVE_INSIGHTS.filter((a) => a.category === filter);
    return [2026, 2025, 2024]
      .map((yr) => ({
        year: yr,
        items: list.filter((a) => a.year === yr),
      }))
      .filter((g) => g.items.length > 0);
  }, [filter]);

  const totalVisible = visibleFeatured.length + visibleArchive.reduce((s, g) => s + g.items.length, 0);
  const archiveCount = visibleArchive.reduce((s, g) => s + g.items.length, 0);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from(".in-in", {
        y: 26,
        opacity: 0,
        duration: 0.78,
        stagger: 0.08,
        ease: "power3.out",
      });
    }, el);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!activeArticle) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveArticle(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [activeArticle]);

  const lead = visibleFeatured[0];
  const restFeatured = visibleFeatured.slice(1);

  return (
    <main ref={rootRef} className="w-full bg-black text-white">
      {/* HERO */}
      <section
        id="in-hero"
        className="w-full border-b border-white/10"
        style={{ paddingTop: "calc(var(--nav-h) + 3.5rem)" }}
      >
        <div className="f3-container pb-14 md:pb-18">
          <nav
            aria-label="Breadcrumb"
            className="in-in flex items-center gap-2 text-[13px] md:text-[14px] text-white/45 mb-12"
          >
            <Link href="/" className="hover:text-white transition-colors">
              Agency
            </Link>
            <span>›</span>
            <span className="text-white">Insights</span>
          </nav>

          <h1 className="in-in font-display-wide text-[clamp(2.3rem,5.4vw,5.1rem)] leading-[1.03] tracking-[-0.04em] text-white max-w-[14ch] [text-wrap:balance]">
            An open space for open minds
          </h1>

          <p className="in-in mt-6 text-[16px] md:text-[19px] leading-[1.52] text-white/55 max-w-[54ch]">
            Where we think out loud. Points of view on design, AI and the
            industries we work in, plus the occasional argument we haven’t
            finished yet.
          </p>

          {/* Filter pills */}
          <div className="in-in mt-10 flex flex-wrap items-center justify-between gap-5 pt-8 border-t border-white/10">
            <div className="flex flex-wrap items-center gap-2.5">
              {FILTER_ORDER.map((val) => {
                const active = filter === val;
                return (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setFilter(val)}
                    className={`h-10 px-4.5 rounded-full text-[14px] font-medium transition-all cursor-pointer inline-flex items-center gap-2 border ${
                      active
                        ? "bg-white text-black border-white"
                        : "bg-transparent text-white/80 border-white/15 hover:border-white/40 hover:text-white"
                    }`}
                  >
                    <span>{val}</span>
                    <span
                      className={`text-[12px] tabular-nums ${
                        active ? "text-black/55" : "text-white/40"
                      }`}
                    >
                      {counts[val]}
                    </span>
                  </button>
                );
              })}
            </div>

            <span className="text-[13px] text-white/45 tabular-nums">
              {totalVisible} {totalVisible === 1 ? "article" : "articles"} · Newest first
            </span>
          </div>
        </div>
      </section>

      {/* FEATURED GRID */}
      {lead && (
        <section className="w-full py-16 md:py-24 border-b border-white/10">
          <div className="f3-container space-y-12 md:space-y-16">
            {/* Lead featured article */}
            <article
              onClick={() => setActiveArticle(lead)}
              className="group grid grid-cols-1 lg:grid-cols-12 rounded-[8px] overflow-hidden border border-white/10 bg-[#0b0b0c] cursor-pointer"
            >
              <div className="lg:col-span-7 relative aspect-[16/10] bg-[#141416] overflow-hidden">
                <img
                  src={lead.image ?? "/images/insight-1.jpg"}
                  alt={lead.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <span className="absolute top-5 left-5 px-3 py-1.5 rounded-full bg-black/70 backdrop-blur-md border border-white/15 text-[12px] text-white">
                  {lead.category} · {lead.date}
                </span>
              </div>
              <div className="lg:col-span-5 p-7 md:p-10 flex flex-col justify-between gap-8">
                <div>
                  <span className="text-[12px] uppercase tracking-[0.08em] text-[#8d8bff]">
                    Latest essay
                  </span>
                  <h2 className="mt-4 font-display-wide text-[clamp(1.75rem,3vw,2.6rem)] leading-[1.1] tracking-[-0.035em] text-white group-hover:text-white/90">
                    {lead.title}
                  </h2>
                  <p className="mt-4 text-[15px] md:text-[16px] leading-[1.58] text-white/58">
                    {lead.excerpt}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-5 border-t border-white/10">
                  <span className="text-[13px] text-white/45">
                    {lead.author} · {lead.readTime}
                  </span>
                  <span className="inline-flex items-center gap-2 text-[14px] font-medium text-white group-hover:text-[#8d8bff] transition-colors">
                    Read the latest <ArrowRight />
                  </span>
                </div>
              </div>
            </article>

            {/* Secondary featured grid */}
            {restFeatured.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-12">
                {restFeatured.map((item) => (
                  <article
                    key={item.id}
                    onClick={() => setActiveArticle(item)}
                    className="group cursor-pointer flex flex-col h-full"
                  >
                    <div className="relative aspect-[1.32] rounded-[6px] overflow-hidden bg-[#101012] border border-white/8">
                      <img
                        src={item.image ?? "/images/insight-2.jpg"}
                        alt={item.title}
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                        loading="lazy"
                      />
                      <span className="absolute bottom-3.5 left-3.5 px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/15 text-[11px] text-white">
                        {item.category}
                      </span>
                    </div>

                    <div className="mt-4 flex items-center gap-2 text-[12px] text-white/45">
                      <span>{item.date}</span>
                      <span>·</span>
                      <span>{item.readTime}</span>
                    </div>

                    <h3 className="mt-2.5 text-[20px] md:text-[21px] leading-[1.24] tracking-[-0.02em] font-medium text-white group-hover:text-[#b4b3ff] transition-colors">
                      {item.title}
                    </h3>

                    <p className="mt-2.5 text-[14px] leading-[1.52] text-white/50 line-clamp-3">
                      {item.excerpt}
                    </p>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* CHRONOLOGICAL ARCHIVE */}
      {visibleArchive.length > 0 && (
        <section className="w-full py-20 md:py-28">
          <div className="f3-container">
            <div className="pb-8 border-b border-white/10 mb-14 flex items-end justify-between gap-4">
              <h2 className="font-display-wide text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.08] tracking-[-0.035em] text-white">
                Archive{" "}
                <span className="text-white/35 tabular-nums">
                  ({archiveCount})
                </span>
              </h2>
            </div>

            <div className="space-y-16">
              {visibleArchive.map((group) => (
                <div
                  key={group.year}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8"
                >
                  <div className="lg:col-span-3">
                    <h3 className="text-[22px] md:text-[24px] font-medium tracking-[-0.025em] text-white">
                      Year {group.year}
                    </h3>
                    <span className="text-[13px] text-white/40 tabular-nums block mt-1">
                      {group.items.length}{" "}
                      {group.items.length === 1 ? "article" : "articles"}
                    </span>
                  </div>

                  <div className="lg:col-span-9 divide-y divide-white/10 border-t border-b border-white/10">
                    {group.items.map((article) => (
                      <button
                        key={article.id}
                        type="button"
                        onClick={() => setActiveArticle(article)}
                        className="group w-full text-left py-5 px-2 -mx-2 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 items-center transition-colors hover:bg-white/[0.03] rounded-[4px] cursor-pointer"
                      >
                        <span className="md:col-span-2 text-[13px] text-white/45 tabular-nums">
                          {article.shortDate}
                        </span>
                        <span className="md:col-span-7 text-[16px] md:text-[17px] font-medium text-white group-hover:text-[#b4b3ff] transition-colors leading-snug">
                          {article.title}
                        </span>
                        <span className="md:col-span-3 flex items-center md:justify-end gap-2 text-[12px] text-white/45">
                          <span>
                            {article.category} · {article.author}
                          </span>
                          <ArrowRight className="w-3.5 h-3.5 text-white/40 group-hover:text-white group-hover:translate-x-1 transition-all" />
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <ContactCTA onOpenBooking={openBooking} />

      {/* ARTICLE READER MODAL */}
      {activeArticle && (
        <div
          className="fixed inset-0 z-[120] bg-black/82 backdrop-blur-md flex justify-end"
          onClick={() => setActiveArticle(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activeArticle.title}
        >
          <div
            className="w-full max-w-[680px] h-full bg-[#09090b] border-l border-white/12 overflow-y-auto flex flex-col justify-between"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="sticky top-0 z-10 flex items-center justify-between px-6 md:px-8 py-5 bg-[#09090b]/92 backdrop-blur-md border-b border-white/10">
                <div className="flex items-center gap-2.5 text-[12px] text-white/60">
                  <span className="px-2.5 py-1 rounded-full bg-[#5553e2]/20 text-[#b4b3ff] font-medium">
                    {activeArticle.category}
                  </span>
                  <span>{activeArticle.date}</span>
                  <span>·</span>
                  <span>{activeArticle.readTime}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveArticle(null)}
                  className="w-9 h-9 rounded-full bg-white/6 hover:bg-white/14 flex items-center justify-center text-white cursor-pointer"
                  aria-label="Close article"
                >
                  <X size={16} />
                </button>
              </div>

              {activeArticle.image && (
                <div className="aspect-[16/9] w-full bg-[#121215] overflow-hidden">
                  <img
                    src={activeArticle.image}
                    alt={activeArticle.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              <article className="px-6 md:px-10 py-10">
                <h2 className="font-display-wide text-[clamp(1.6rem,3vw,2.3rem)] leading-[1.12] tracking-[-0.035em] text-white">
                  {activeArticle.title}
                </h2>
                <p className="mt-4 text-[14px] text-white/45">
                  By {activeArticle.author}
                </p>

                <p className="mt-8 text-[18px] leading-[1.55] text-white/85 font-normal">
                  {activeArticle.excerpt}
                </p>

                <div className="mt-7 space-y-5 text-[16px] leading-[1.7] text-white/62">
                  {activeArticle.body.map((para) => (
                    <p key={para}>{para}</p>
                  ))}
                </div>
              </article>
            </div>

            <div className="px-6 md:px-10 py-6 border-t border-white/10 bg-[#0b0b0d] flex flex-wrap items-center justify-between gap-4">
              <span className="text-[14px] text-white/55">
                Want to discuss this with our team?
              </span>
              <button
                type="button"
                onClick={() => {
                  setActiveArticle(null);
                  openBooking();
                }}
                className="f3-btn-solid !py-2.5 !px-5 !text-[14px]"
              >
                <span>Start a conversation</span>
                <ArrowRight />
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export default function InsightsView() {
  return (
    <WorkPageShell>
      {({ openBooking }) => <InsightsContent openBooking={openBooking} />}
    </WorkPageShell>
  );
}
