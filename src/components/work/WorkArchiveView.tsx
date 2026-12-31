"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ChevronDown, ChevronRight, Sparkles } from "lucide-react";
import {
  LAB_EXPERIMENTS,
  LabExperiment,
  WORK_ARCHIVE,
  WORK_DISCIPLINES,
  WORK_INDUSTRIES,
  WorkDiscipline,
} from "@/lib/workPages";
import WorkPageShell from "../WorkPageShell";
import ContactCTA from "../ContactCTA";

gsap.registerPlugin(ScrollTrigger);

export default function WorkArchiveView() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [discipline, setDiscipline] = useState<"All work" | WorkDiscipline>("All work");
  const [industry, setIndustry] = useState("All industries");
  const [indOpen, setIndOpen] = useState(false);

  // Interactive Capsule Machine state
  const [dispensing, setDispensing] = useState(false);
  const [capsuleIdx, setCapsuleIdx] = useState<number | null>(null);
  const capsule: LabExperiment | null =
    capsuleIdx !== null ? LAB_EXPERIMENTS[capsuleIdx] : null;

  const filtered = useMemo(() => {
    return WORK_ARCHIVE.filter((item) => {
      const okDisc =
        discipline === "All work" || item.disciplines.includes(discipline);
      const okInd =
        industry === "All industries" || item.industry === industry;
      return okDisc && okInd;
    });
  }, [discipline, industry]);

  const countFor = (d: "All work" | WorkDiscipline) =>
    d === "All work"
      ? WORK_ARCHIVE.length
      : WORK_ARCHIVE.filter((i) => i.disciplines.includes(d)).length;

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from(".ow-hero-anim", {
        y: 28,
        opacity: 0,
        duration: 0.9,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
      });
    }, root);

    return () => ctx.revert();
  }, []);

  const crackCapsule = () => {
    if (dispensing) return;
    setDispensing(true);
    window.setTimeout(() => {
      const next =
        capsuleIdx === null
          ? Math.floor(Math.random() * LAB_EXPERIMENTS.length)
          : (capsuleIdx + 1 + Math.floor(Math.random() * (LAB_EXPERIMENTS.length - 1))) %
            LAB_EXPERIMENTS.length;
      setCapsuleIdx(next);
      setDispensing(false);
    }, 360);
  };

  return (
    <WorkPageShell>
      {({ openBooking, openCase }) => (
        <div ref={rootRef}>
          <main className="relative w-full bg-black">
            {/* Hero */}
            <section className="relative pt-[calc(var(--nav-h)+56px)] md:pt-[calc(var(--nav-h)+88px)] pb-14 md:pb-20 bg-black">
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(50% 55% at 75% 25%, rgba(85,83,226,0.12) 0%, rgba(0,0,0,0) 70%)",
                }}
                aria-hidden="true"
              />
              <div className="relative z-10 w-full max-w-[1920px] mx-auto px-5 sm:px-7 lg:px-10 xl:px-14">
                <nav
                  aria-label="Breadcrumb"
                  className="ow-hero-anim flex items-center gap-1.5 text-[13px] text-white/45 mb-6"
                >
                  <Link href="/" className="hover:text-white transition-colors">
                    Work
                  </Link>
                  <ChevronRight size={12} className="text-white/30" />
                  <span className="text-white/85">Our work</span>
                </nav>

                <h1 className="ow-hero-anim font-display-wide text-white text-[clamp(2.5rem,5.8vw,5.4rem)] leading-[1.0] tracking-[-0.045em] max-w-[14ch]">
                  Design that ships, not just pitches.
                </h1>
                <p className="ow-hero-anim mt-6 text-[16px] md:text-[19px] leading-[1.52] text-white/55 max-w-[54ch]">
                  What we learn in one industry sharpens the next. Retention from
                  gaming, trust from energy, clarity from culture. Here’s the work
                  we can show.
                </p>
              </div>
            </section>

            {/* Filter bar + Editorial 2-column case study grid */}
            <section id="ow-browse" className="relative w-full bg-black pb-24 md:pb-32">
              <div className="w-full max-w-[1920px] mx-auto px-5 sm:px-7 lg:px-10 xl:px-14">
                <div className="relative z-20 py-4 mb-10 md:mb-14 border-y border-white/10 flex flex-wrap items-center justify-between gap-4">
                  {/* Discipline pills */}
                  <div className="flex flex-wrap items-center gap-2">
                    {WORK_DISCIPLINES.map((d) => {
                      const active = discipline === d;
                      return (
                        <button
                          key={d}
                          type="button"
                          onClick={() => setDiscipline(d)}
                          className={`inline-flex items-center gap-2 h-10 px-4 rounded-full text-[13px] md:text-[14px] transition-all cursor-pointer ${
                            active
                              ? "bg-white text-black font-medium"
                              : "bg-white/[0.04] text-white/75 border border-white/10 hover:text-white hover:border-white/25"
                          }`}
                        >
                          <span>{d}</span>
                          <span
                            className={`text-[12px] tabular-nums ${
                              active ? "text-black/60" : "text-white/40"
                            }`}
                          >
                            {countFor(d)}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Industry dropdown */}
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setIndOpen((v) => !v)}
                      className="inline-flex items-center gap-2.5 h-10 px-4 rounded-full bg-white/[0.04] border border-white/14 text-[13px] md:text-[14px] text-white hover:border-white/30 transition-colors cursor-pointer"
                    >
                      <span>{industry}</span>
                      <ChevronDown
                        size={14}
                        className={`transition-transform ${indOpen ? "rotate-180" : ""}`}
                      />
                    </button>
                    {indOpen && (
                      <div className="absolute right-0 top-full mt-2 w-[230px] rounded-[10px] bg-[#0b0b0c] border border-white/12 shadow-2xl p-2 z-30">
                        {WORK_INDUSTRIES.map((ind) => (
                          <button
                            key={ind}
                            type="button"
                            onClick={() => {
                              setIndustry(ind);
                              setIndOpen(false);
                            }}
                            className={`w-full text-left px-3 py-2 rounded-[6px] text-[13px] transition-colors cursor-pointer ${
                              industry === ind
                                ? "bg-white/10 text-white font-medium"
                                : "text-white/75 hover:bg-white/[0.06] hover:text-white"
                            }`}
                          >
                            {ind}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Case Study Grid */}
                {filtered.length === 0 ? (
                  <div className="py-24 text-center border border-white/10 rounded-[8px] bg-[#070707]">
                    <p className="text-[18px] text-white/70">
                      No projects match this filter combination.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setDiscipline("All work");
                        setIndustry("All industries");
                      }}
                      className="mt-5 f3-btn-outline h-11 px-5 text-[14px]"
                    >
                      Reset filters
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 lg:gap-x-8 gap-y-14 md:gap-y-20">
                    {filtered.map((item) => (
                      <article key={item.id} className="group flex flex-col gap-5">
                        <button
                          type="button"
                          onClick={() => openCase(item)}
                          className="relative block w-full aspect-[16/10.5] rounded-[6px] overflow-hidden bg-[#0d0d0d] cursor-pointer text-left"
                        >
                          <img
                            src={item.image}
                            alt={`${item.client} — ${item.headline}`}
                            className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045]"
                            loading="lazy"
                          />
                          <div
                            className="absolute inset-0 pointer-events-none"
                            style={{
                              background:
                                "linear-gradient(180deg, rgba(0,0,0,0.28) 0%, rgba(0,0,0,0) 40%, rgba(0,0,0,0.52) 100%)",
                            }}
                          />
                          <span className="absolute top-4 left-4 font-display-wide uppercase text-[14px] md:text-[15px] tracking-[0.03em] text-white font-semibold">
                            {item.client}
                          </span>
                          <span className="absolute top-4 right-4 px-3 py-1.5 rounded-[3px] bg-[#f43d06] text-white text-[12px] font-medium leading-none">
                            {item.industry}
                          </span>
                          <div className="absolute bottom-4 left-4 flex flex-wrap gap-1.5">
                            {item.tags.map((t) => (
                              <span
                                key={t}
                                className="px-2.5 py-1.5 rounded-[4px] bg-black/80 border border-white/10 text-[11px] md:text-[12px] text-white leading-none"
                              >
                                {t}
                              </span>
                            ))}
                          </div>
                        </button>

                        <div className="flex flex-col gap-2.5">
                          <h2 className="text-[22px] md:text-[26px] leading-[1.18] tracking-[-0.03em] font-medium text-white">
                            <button
                              type="button"
                              onClick={() => openCase(item)}
                              className="text-left f3-underline-sweep cursor-pointer"
                            >
                              {item.headline}
                            </button>
                          </h2>
                          <p className="text-[14px] md:text-[15px] leading-[1.52] text-white/50 max-w-[54ch]">
                            {item.description}
                          </p>
                          <div className="flex flex-wrap items-center gap-6 pt-2 text-[13px]">
                            {item.stats.map((st) => (
                              <div key={st.label} className="flex items-baseline gap-2">
                                <span className="text-white font-medium tabular-nums">
                                  {st.value}
                                </span>
                                <span className="text-white/40">{st.label}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </div>
            </section>

            {/* Interactive Capsule Machine teaser (#ow-lab) */}
            <section
              id="ow-lab"
              className="relative w-full bg-[#09090b] border-y border-white/10 py-24 md:py-32"
            >
              <div className="w-full max-w-[1920px] mx-auto px-5 sm:px-7 lg:px-10 xl:px-14">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                  <div className="lg:col-span-5 flex flex-col gap-6">
                    <span className="text-[12px] uppercase tracking-[0.1em] text-[#5553e2]">
                      Laboratory Machine
                    </span>
                    <h2 className="font-display-wide text-[clamp(2rem,3.8vw,3.4rem)] leading-[1.06] tracking-[-0.04em] text-white">
                      One capsule, one archive
                    </h2>
                    <p className="text-[15px] md:text-[17px] leading-[1.55] text-white/55 max-w-[42ch]">
                      Press the button, crack the capsule. Each one holds
                      something we made just to see if we could.
                    </p>
                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <button
                        type="button"
                        onClick={crackCapsule}
                        className="f3-btn-solid h-12 px-6 text-[15px]"
                      >
                        <Sparkles size={15} />
                        <span>{dispensing ? "Dispensing…" : "Crack a capsule"}</span>
                      </button>
                      <Link
                        href="/laboratory"
                        className="f3-btn-outline h-12 px-6 text-[15px]"
                      >
                        <span>Enter the lab</span>
                        <ArrowRight size={15} />
                      </Link>
                    </div>
                  </div>

                  {/* Dispensed capsule readout card */}
                  <div className="lg:col-span-7">
                    <div
                      className={`rounded-[10px] border border-white/12 bg-black p-7 md:p-9 transition-all duration-300 ${
                        dispensing ? "scale-[0.98] opacity-60" : "scale-100 opacity-100"
                      }`}
                    >
                      {capsule ? (
                        <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
                          <div className="sm:col-span-5 aspect-[4/3] rounded-[6px] overflow-hidden bg-[#141414]">
                            <img
                              src={capsule.image}
                              alt={capsule.title}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="sm:col-span-7 flex flex-col gap-3">
                            <div className="flex items-center justify-between text-[12px] font-mono text-white/45">
                              <span>{capsule.code}</span>
                              <span className="text-[#5553e2]">{capsule.type}</span>
                            </div>
                            <h3 className="text-[24px] font-medium text-white tracking-[-0.03em]">
                              {capsule.title}
                            </h3>
                            <p className="text-[14px] leading-[1.52] text-white/55">
                              {capsule.description}
                            </p>
                            <div className="flex items-center justify-between pt-3 border-t border-white/10 text-[13px]">
                              <span className="text-white/45">{capsule.mix}</span>
                              <Link
                                href="/laboratory"
                                className="inline-flex items-center gap-1.5 text-[#5553e2] hover:text-white transition-colors"
                              >
                                <span>Open in Lab</span>
                                <ArrowRight size={14} />
                              </Link>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="py-12 md:py-16 flex flex-col items-center text-center gap-3">
                          <span className="font-mono text-[13px] tracking-[0.16em] text-white/35">
                            CODE · DX–????
                          </span>
                          <h3 className="text-[22px] text-white font-medium">
                            Ready to dispense
                          </h3>
                          <p className="text-[14px] text-white/45 max-w-[36ch]">
                            Click <strong className="text-white/80">Crack a capsule</strong> to pull a random shader, motion test, or AI tool from the lab archive.
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Statement closer */}
            <section className="relative w-full bg-black py-28 md:py-36">
              <div className="w-full max-w-[1920px] mx-auto px-5 sm:px-7 lg:px-10 xl:px-14 text-center">
                <h2 className="font-display-wide text-white text-[clamp(2rem,5vw,4.8rem)] leading-[1.06] tracking-[-0.045em] max-w-[16ch] mx-auto">
                  Build what matters and move with intent.
                </h2>
              </div>
            </section>

            <ContactCTA onOpenBooking={openBooking} />
          </main>
        </div>
      )}
    </WorkPageShell>
  );
}
