"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Check, Share2, Play, X } from "lucide-react";
import {
  ABOUT_COMMENTS,
  PRODUCTION_STILLS,
  SPECIAL_THANKS,
  STUDIO_CITIES,
  TEAM_GROUPS,
  TEAM_LEADERS,
} from "@/lib/agencyPages";
import WorkPageShell from "../WorkPageShell";
import ServiceHeroParticles from "../ServiceHeroParticles";
import Awards from "../Awards";
import Insights from "../Insights";
import ContactCTA from "../ContactCTA";
import { ArrowRight } from "../Icons";

gsap.registerPlugin(ScrollTrigger);

function AboutContent({ openBooking }: { openBooking: () => void }) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [copied, setCopied] = useState(false);
  const [reelOpen, setReelOpen] = useState(false);
  const [times, setTimes] = useState<Record<string, string>>({});

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const map: Record<string, string> = {};
      for (const c of STUDIO_CITIES) {
        map[c.city] = new Intl.DateTimeFormat("en-GB", {
          timeZone: c.timezone,
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(now);
      }
      setTimes(map);
    };
    update();
    const id = window.setInterval(update, 15000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from(".ab-hero-in", {
        y: 28,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        ease: "power3.out",
      });

      gsap.from(".ab-comment", {
        scale: 0.88,
        y: 18,
        opacity: 0,
        duration: 0.75,
        stagger: 0.14,
        delay: 0.35,
        ease: "back.out(1.4)",
      });

      gsap.utils.toArray<HTMLElement>(".ab-reveal").forEach((block) => {
        gsap.from(block, {
          y: 26,
          opacity: 0,
          duration: 0.75,
          ease: "power3.out",
          scrollTrigger: {
            trigger: block,
            start: "top 84%",
            once: true,
          },
        });
      });
    }, el);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!reelOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setReelOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [reelOpen]);

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <main ref={rootRef} className="w-full bg-black text-white">
      {/* HERO — shared design canvas with live collaborator comment pins */}
      <section
        id="ab-hero"
        className="relative w-full overflow-hidden border-b border-white/10"
        style={{
          paddingTop: "calc(var(--nav-h) + 3.5rem)",
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.085) 1px, transparent 1px)",
          backgroundSize: "34px 34px",
        }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(circle at 50% 35%, rgba(85,83,226,0.16) 0%, rgba(0,0,0,0) 62%), linear-gradient(180deg, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0.92) 100%)",
          }}
        />

        <div className="f3-container relative z-10 pb-16 md:pb-24">
          {/* Top breadcrumb + Share project pill */}
          <div className="ab-hero-in flex flex-wrap items-center justify-between gap-4 mb-14 md:mb-20">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 text-[13px] md:text-[14px] text-white/45"
            >
              <Link href="/" className="hover:text-white transition-colors">
                Agency
              </Link>
              <span>›</span>
              <span className="text-white">About</span>
            </nav>

            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-2 h-9 px-4 rounded-full bg-white/6 hover:bg-white/12 border border-white/12 text-[13px] font-medium text-white transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check size={14} className="text-[#a4e253]" />
                  <span>Link copied</span>
                </>
              ) : (
                <>
                  <Share2 size={13} className="text-[#5553e2]" />
                  <span>Share page</span>
                </>
              )}
            </button>
          </div>

          {/* Centerpiece Figma-style Artboard Headline + Floating Comments */}
          <div className="relative py-12 md:py-24 lg:py-28 flex flex-col items-center justify-center text-center">
            {ABOUT_COMMENTS.map((c) => (
              <div
                key={c.id}
                className={`ab-comment hidden md:flex absolute ${c.positionClass} items-start gap-2.5 px-3.5 py-2.5 rounded-[14px] rounded-tl-[4px] bg-[#0e0e11]/92 backdrop-blur-md border border-white/12 shadow-[0_14px_40px_rgba(0,0,0,0.45)] text-left max-w-[210px]`}
              >
                <span
                  className="w-7 h-7 rounded-full shrink-0 flex items-center justify-center text-[11px] font-semibold text-black"
                  style={{ backgroundColor: c.color }}
                >
                  {c.initial}
                </span>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 text-[11px] leading-none">
                    <span className="font-semibold text-white">{c.author}</span>
                    <span className="text-white/40">· {c.time}</span>
                  </div>
                  <p className="mt-1 text-[13px] text-white/85 leading-snug">
                    {c.message}
                  </p>
                </div>
              </div>
            ))}

            <div className="ab-hero-in inline-flex items-center gap-2 px-3 py-1 rounded-[4px] border border-[#5553e2]/45 bg-[#5553e2]/10 text-[12px] tracking-[0.02em] text-[#b4b3ff] mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#5553e2]" />
              <span>Shared studio canvas · 5 cities online</span>
            </div>

            <div className="ab-hero-in relative px-4 md:px-10 py-4 md:py-6 border border-[#5553e2]/45">
              {/* Selection frame corner handles */}
              <span className="absolute -top-1 -left-1 w-2 h-2 bg-white border border-[#5553e2]" />
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-white border border-[#5553e2]" />
              <span className="absolute -bottom-1 -left-1 w-2 h-2 bg-white border border-[#5553e2]" />
              <span className="absolute -bottom-1 -right-1 w-2 h-2 bg-white border border-[#5553e2]" />

              <h1 className="font-display-wide text-[clamp(2.4rem,6.8vw,6.4rem)] leading-[0.98] tracking-[-0.045em] text-white">
                We are Delta–X
              </h1>
            </div>

            <p className="ab-hero-in mt-7 text-[15px] md:text-[17px] leading-[1.55] text-white/55 max-w-[54ch]">
              Senior people across strategy, design and development, working
              from cities across Europe and the Americas. The team you meet at
              the start is the team that ships the work.
            </p>
          </div>

          {/* Mobile inline collaborator comments strip */}
          <div className="flex md:hidden flex-wrap justify-center gap-2.5 mt-4 mb-8">
            {ABOUT_COMMENTS.map((c) => (
              <div
                key={c.id}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0f0f12] border border-white/10 text-[12px]"
              >
                <span
                  className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold text-black"
                  style={{ backgroundColor: c.color }}
                >
                  {c.initial}
                </span>
                <span className="text-white/85">{c.message}</span>
              </div>
            ))}
          </div>

          {/* Showreel showcase card */}
          <div className="ab-hero-in mt-8 md:mt-12">
            <button
              type="button"
              onClick={() => setReelOpen(true)}
              className="group relative block w-full aspect-[16/8.2] md:aspect-[16/7.2] rounded-[6px] overflow-hidden border border-white/10 bg-[#0b0b0d] text-left cursor-pointer"
            >
              <img
                src="/images/team-5.jpg"
                alt="Delta X studio reel preview"
                className="w-full h-full object-cover opacity-75 transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(0,0,0,0.18) 0%, rgba(0,0,0,0.68) 100%)",
                }}
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
                <span className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-white text-black flex items-center justify-center transition-transform duration-300 group-hover:scale-110 shadow-[0_12px_40px_rgba(0,0,0,0.45)]">
                  <Play size={22} fill="currentColor" className="ml-1" />
                </span>
                <span className="text-[13px] md:text-[14px] tracking-[0.04em] uppercase text-white/85">
                  Delta X — Studio reel · 2026
                </span>
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* STATEMENT */}
      <section id="ab-statement" className="w-full bg-black py-24 md:py-36 border-b border-white/10">
        <div className="f3-container">
          <div className="ab-reveal max-w-[980px] mx-auto text-center">
            <h2 className="font-display-wide text-[clamp(1.7rem,3.6vw,3.3rem)] leading-[1.18] tracking-[-0.035em] text-white [text-wrap:balance]">
              We design and build digital products that grow businesses. From
              first direction to launch, every decision has a reason and
              everything is built for real use.
            </h2>

            <div className="mt-10 md:mt-12 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={openBooking}
                className="f3-btn-solid"
              >
                <span>Start a project today</span>
                <ArrowRight />
              </button>
              <Link href="/work" className="f3-btn-outline">
                <span>See our work</span>
                <ArrowRight />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* TEAM — Grouped senior roster */}
      <section id="ab-team" className="w-full bg-black py-24 md:py-32">
        <div className="f3-container">
          <div className="ab-reveal flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-white/10 mb-14 md:mb-16">
            <div>
              <span className="text-[12px] uppercase tracking-[0.08em] text-white/40 block mb-3">
                Agency archive
              </span>
              <h2 className="font-display-wide text-[clamp(2rem,4.4vw,3.8rem)] leading-[1.06] tracking-[-0.04em] text-white">
                The people you’ll work with
              </h2>
            </div>
            <p className="text-[15px] md:text-[16px] leading-[1.55] text-white/55 max-w-[46ch]">
              Senior people across strategy, design and development, working
              from cities across Europe and South America. The team you meet at
              the start is the team that ships the work.
            </p>
          </div>

          {/* Founders Row */}
          <div className="ab-reveal grid grid-cols-1 md:grid-cols-2 gap-6 mb-20">
            {TEAM_LEADERS.map((leader) => (
              <article
                key={leader.name}
                className="group relative rounded-[6px] overflow-hidden border border-white/10 bg-[#0b0b0c]"
              >
                <div className="aspect-[16/10] overflow-hidden bg-[#141416]">
                  <img
                    src={leader.avatar}
                    alt={leader.name}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                </div>
                <div className="p-6 md:p-7 flex items-end justify-between gap-4">
                  <div>
                    <h3 className="text-[22px] md:text-[26px] font-medium tracking-[-0.025em] text-white">
                      {leader.name}
                    </h3>
                    <p className="text-[14px] md:text-[15px] text-white/55 mt-1">
                      {leader.role}
                    </p>
                  </div>
                  <span className="text-[13px] text-white/40 shrink-0 text-right">
                    {leader.city} · {leader.since}
                  </span>
                </div>
              </article>
            ))}
          </div>

          {/* Discipline Groups */}
          <div className="space-y-16 md:space-y-20">
            {TEAM_GROUPS.map((group) => (
              <div
                key={group.id}
                className="ab-reveal grid grid-cols-1 lg:grid-cols-12 gap-8 pt-10 border-t border-white/10"
              >
                <div className="lg:col-span-4">
                  <h3 className="text-[24px] md:text-[28px] font-medium tracking-[-0.025em] text-white">
                    {group.title}
                  </h3>
                  <p className="mt-2 text-[14px] md:text-[15px] leading-[1.5] text-white/50 max-w-[30ch]">
                    {group.subtitle}
                  </p>
                </div>

                <div className="lg:col-span-8 divide-y divide-white/10 border-t border-b border-white/10 lg:border-t-0">
                  {group.members.map((m) => (
                    <div
                      key={m.name}
                      className="group py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors hover:bg-white/[0.02] px-2 -mx-2 rounded-[4px]"
                    >
                      <div className="flex items-center gap-4">
                        <img
                          src={m.avatar}
                          alt={m.name}
                          className="w-11 h-11 rounded-full object-cover grayscale group-hover:grayscale-0 transition-all border border-white/10"
                          loading="lazy"
                        />
                        <div>
                          <div className="text-[17px] font-medium text-white">
                            {m.name}
                          </div>
                          <div className="text-[13px] text-white/50">
                            {m.role}
                          </div>
                        </div>
                      </div>
                      <span className="text-[13px] text-white/40 tabular-nums sm:text-right pl-[60px] sm:pl-0">
                        {m.city} · {m.since}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Production stills */}
          <div className="ab-reveal mt-24 pt-12 border-t border-white/10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <h3 className="text-[24px] md:text-[28px] font-medium tracking-[-0.025em] text-white">
                  Production stills
                </h3>
                <p className="text-[14px] text-white/45 mt-1">
                  Taken between meetings. Nobody was asked to pose.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {PRODUCTION_STILLS.map((still) => (
                <figure key={still.id} className="group">
                  <div className="aspect-[4/3] rounded-[4px] overflow-hidden bg-[#101012] border border-white/8">
                    <img
                      src={still.image}
                      alt={still.caption}
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-[1.04]"
                      loading="lazy"
                    />
                  </div>
                  <figcaption className="mt-3 flex flex-col gap-0.5">
                    <span className="text-[11px] uppercase tracking-[0.06em] text-[#5553e2]">
                      {still.label}
                    </span>
                    <span className="text-[13px] text-white/65">
                      {still.caption}
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>

            {/* Special thanks */}
            <div className="mt-14 pt-8 border-t border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <h3 className="text-[16px] font-medium text-white">
                  Special thanks
                </h3>
                <p className="text-[13px] text-white/40 mt-0.5">
                  No cushions were harmed in the making of this website.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                {SPECIAL_THANKS.map((p) => (
                  <span
                    key={p.name}
                    className="px-3.5 py-2 rounded-full border border-white/10 bg-[#0b0b0c] text-[13px] text-white/75"
                  >
                    <strong className="text-white font-medium">{p.name}</strong>{" "}
                    <span className="text-white/40">— {p.note}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ONE TEAM. MANY CITIES. (reusing our crisp stippled globe!) */}
      <section
        id="ab-globe"
        className="relative w-full min-h-[580px] md:min-h-[680px] bg-black overflow-hidden border-t border-b border-white/10 flex items-center"
      >
        <ServiceHeroParticles slug="websites" />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(90deg, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.58) 46%, rgba(0,0,0,0.12) 100%)",
          }}
        />

        <div className="f3-container relative z-10 py-20 md:py-28">
          <div className="max-w-[540px]">
            <span className="text-[12px] uppercase tracking-[0.08em] text-[#8d8bff] block mb-4">
              Distributed by design
            </span>
            <h2 className="font-display-wide text-[clamp(2.2rem,4.6vw,4.2rem)] leading-[1.04] tracking-[-0.04em] text-white">
              One team.
              <br />
              Many cities.
            </h2>

            <ul className="mt-10 divide-y divide-white/10 border-t border-b border-white/10">
              {STUDIO_CITIES.map((c) => (
                <li
                  key={c.city}
                  className="py-4 flex items-center justify-between gap-4"
                >
                  <div>
                    <div className="text-[16px] font-medium text-white">
                      {c.city}
                    </div>
                    <div className="text-[13px] text-white/45">
                      {c.discipline} · {c.country}
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="font-display-wide text-[17px] text-white tabular-nums">
                      {times[c.city] ?? "--:--"}
                    </div>
                    <div className="text-[11px] text-white/40">
                      {c.offsetLabel}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Shared home bands */}
      <Awards />
      <Insights onOpenBooking={openBooking} />
      <ContactCTA onOpenBooking={openBooking} />

      {/* Lightweight Reel Preview Modal */}
      {reelOpen && (
        <div
          className="fixed inset-0 z-[120] bg-black/88 backdrop-blur-md flex items-center justify-center p-4 md:p-8"
          onClick={() => setReelOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Delta X studio reel preview"
        >
          <div
            className="relative w-full max-w-[980px] rounded-[8px] overflow-hidden border border-white/15 bg-[#0b0b0c] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
              <span className="text-[14px] font-medium text-white">
                Delta X — 2026 Showreel Snapshot
              </span>
              <button
                type="button"
                onClick={() => setReelOpen(false)}
                className="w-8 h-8 rounded-full bg-white/8 hover:bg-white/16 flex items-center justify-center text-white cursor-pointer"
                aria-label="Close reel"
              >
                <X size={16} />
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-0.5 bg-white/10">
              <div className="relative aspect-[4/3] bg-black">
                <img
                  src="/images/case-1.jpg"
                  alt="Alpiq control layer"
                  className="w-full h-full object-cover"
                />
                <span className="absolute bottom-3 left-3 text-[12px] px-2.5 py-1 rounded bg-black/75 text-white">
                  Alpiq · Energy
                </span>
              </div>
              <div className="relative aspect-[4/3] bg-black">
                <img
                  src="/images/case-2.jpg"
                  alt="The Pendragon Cycle"
                  className="w-full h-full object-cover"
                />
                <span className="absolute bottom-3 left-3 text-[12px] px-2.5 py-1 rounded bg-black/75 text-white">
                  Pendragon · Webby
                </span>
              </div>
              <div className="relative aspect-[4/3] bg-black">
                <img
                  src="/images/case-3.jpg"
                  alt="TripleKey SaaS platform"
                  className="w-full h-full object-cover"
                />
                <span className="absolute bottom-3 left-3 text-[12px] px-2.5 py-1 rounded bg-black/75 text-white">
                  TripleKey · SaaS
                </span>
              </div>
            </div>
            <div className="px-5 py-4 flex flex-wrap items-center justify-between gap-4 bg-[#0b0b0c]">
              <p className="text-[14px] text-white/55">
                Explore the full interactive case studies in our work archive.
              </p>
              <Link
                href="/work"
                onClick={() => setReelOpen(false)}
                className="f3-btn-solid !py-2.5 !px-5 !text-[14px]"
              >
                <span>Open work archive</span>
                <ArrowRight />
              </Link>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export default function AboutView() {
  return (
    <WorkPageShell>
      {({ openBooking }) => <AboutContent openBooking={openBooking} />}
    </WorkPageShell>
  );
}
