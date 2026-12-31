"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowLeft, ArrowRight, ChevronRight } from "lucide-react";
import { BRAND, CLIENT_LOGOS } from "@/lib/data";
import {
  PROCESS_AI_ROWS,
  PROCESS_FAQS,
  PROCESS_FRAMEWORK,
  PROCESS_VALUES,
} from "@/lib/workPages";
import { ClientLogoMark } from "../Icons";
import WorkPageShell from "../WorkPageShell";
import Insights from "../Insights";
import ContactCTA from "../ContactCTA";

gsap.registerPlugin(ScrollTrigger);

export default function ProcessView() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [activeAiIdx, setActiveAiIdx] = useState(0);
  const [activeStage, setActiveStage] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from(".ps-hero-anim", {
        y: 28,
        opacity: 0,
        duration: 0.9,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
      });
      gsap.utils.toArray<HTMLElement>(".ps-group").forEach((grp) => {
        const items = grp.querySelectorAll(".ps-item");
        if (!items.length) return;
        gsap.from(items, {
          y: 26,
          opacity: 0,
          duration: 0.85,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: { trigger: grp, start: "top 82%", once: true },
        });
      });
    }, root);

    return () => ctx.revert();
  }, []);

  const currentAi = PROCESS_AI_ROWS[activeAiIdx];
  const currentStage = PROCESS_FRAMEWORK[activeStage];

  return (
    <WorkPageShell>
      {({ openBooking }) => (
        <div ref={rootRef}>
          <main className="relative w-full bg-black">
            {/* Hero */}
            <section className="relative min-h-[82svh] flex flex-col justify-between pt-[calc(var(--nav-h)+56px)] bg-black overflow-hidden">
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(55% 50% at 72% 38%, rgba(85,83,226,0.16) 0%, rgba(0,0,0,0) 70%)",
                }}
                aria-hidden="true"
              />
              <div className="relative z-10 flex-1 flex flex-col justify-end w-full max-w-[1920px] mx-auto px-5 sm:px-7 lg:px-10 xl:px-14 pb-16">
                <nav
                  aria-label="Breadcrumb"
                  className="ps-hero-anim flex items-center gap-1.5 text-[13px] text-white/45 mb-6"
                >
                  <Link href="/work" className="hover:text-white transition-colors">
                    Work
                  </Link>
                  <ChevronRight size={12} className="text-white/30" />
                  <span className="text-white/85">Process</span>
                </nav>

                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10">
                  <div className="max-w-[740px]">
                    <h1 className="ps-hero-anim font-display-wide text-white text-[clamp(2.5rem,5.4vw,5.2rem)] leading-[1.0] tracking-[-0.045em]">
                      Built around the challenge. Not the process.
                    </h1>
                    <p className="ps-hero-anim mt-6 text-[16px] md:text-[19px] leading-[1.52] text-white/55 max-w-[54ch]">
                      No two businesses face the same problem, so why should they
                      follow the same process? We put the right thinking, people
                      and skills around what matters most to you.
                    </p>
                  </div>
                  <div className="ps-hero-anim flex flex-wrap gap-3 shrink-0">
                    <button
                      type="button"
                      onClick={openBooking}
                      className="f3-btn-solid h-12 px-6 text-[15px]"
                    >
                      <span>Start a project</span>
                      <ArrowRight size={16} />
                    </button>
                    <a href="#ps-framework" className="f3-btn-outline h-12 px-6 text-[15px]">
                      <span>See how we work</span>
                      <ArrowRight size={15} />
                    </a>
                  </div>
                </div>
              </div>

              {/* Client strip */}
              <div className="relative z-10 border-t border-white/10 py-6">
                <div className="w-full max-w-[1920px] mx-auto px-5 sm:px-7 lg:px-10 xl:px-14 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-10">
                  <span className="text-[12px] text-white/40 whitespace-nowrap shrink-0">
                    Clients we’ve worked with
                  </span>
                  <div className="f3-marquee-mask overflow-hidden flex-1">
                    <div className="f3-marquee-track items-center gap-12">
                      {[...CLIENT_LOGOS.slice(0, 10), ...CLIENT_LOGOS.slice(0, 10)].map(
                        (logo, i) => (
                          <div key={`${logo}-${i}`} className="opacity-70 shrink-0">
                            <ClientLogoMark name={logo} />
                          </div>
                        )
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Statement */}
            <section className="ps-group relative w-full bg-black py-24 md:py-36">
              <div className="w-full max-w-[1920px] mx-auto px-5 sm:px-7 lg:px-10 xl:px-14">
                <h2 className="ps-item font-display-wide text-white text-[clamp(2rem,4.6vw,4.2rem)] leading-[1.06] tracking-[-0.04em] max-w-[16ch] mb-12 md:mb-16">
                  Progress isn’t linear. Neither are we.
                </h2>
                <hr className="border-0 border-t border-white/10 mb-12 md:mb-16" />
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
                  <p className="ps-item lg:col-span-5 text-[19px] md:text-[22px] leading-[1.45] text-white">
                    The best ideas rarely follow a straight line. They come from
                    curiosity, working closely together, trying things and
                    questioning what everyone assumes.
                  </p>
                  <div className="ps-item lg:col-span-6 lg:col-start-7 flex flex-col gap-5 text-[16px] leading-[1.6] text-white/60">
                    <p>
                      We bring strategy, creative ambition and technical skill to
                      the hard parts and turn what’s possible into a real business
                      advantage.
                    </p>
                    <p className="text-white/90 font-medium">
                      Structured enough to give you confidence. Flexible enough to
                      make room for something better.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* AI accelerates. People decide. */}
            <section className="ps-group relative w-full bg-[#08080a] border-y border-white/10 py-24 md:py-32">
              <div className="w-full max-w-[1920px] mx-auto px-5 sm:px-7 lg:px-10 xl:px-14">
                <div className="mb-14 md:mb-18">
                  <span className="ps-item text-[12px] uppercase tracking-[0.1em] text-[#5553e2] block mb-4">
                    AI native by design
                  </span>
                  <h2 className="ps-item font-display-wide text-white text-[clamp(2rem,4.2vw,3.8rem)] leading-[1.06] tracking-[-0.04em]">
                    AI accelerates. People decide.
                  </h2>
                  <p className="ps-item mt-5 text-[16px] md:text-[18px] leading-[1.55] text-white/55 max-w-[60ch]">
                    AI runs through every stage of how we work, from the first
                    research question to the final release. Judgement, taste and
                    accountability stay with a small, senior team that answers for
                    the work.
                  </p>
                </div>

                {/* Interactive 5-row comparison */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                  <div className="lg:col-span-7 border-t border-white/12">
                    {PROCESS_AI_ROWS.map((row, idx) => {
                      const active = idx === activeAiIdx;
                      return (
                        <button
                          key={row.stage}
                          type="button"
                          onMouseEnter={() => setActiveAiIdx(idx)}
                          onClick={() => setActiveAiIdx(idx)}
                          className={`w-full text-left py-6 px-3 border-b border-white/12 grid grid-cols-12 gap-4 items-center transition-colors cursor-pointer ${
                            active ? "bg-white/[0.04]" : "hover:bg-white/[0.02]"
                          }`}
                        >
                          <span className="col-span-3 text-[16px] md:text-[18px] font-medium text-white">
                            {row.stage}
                          </span>
                          <span className="col-span-4 text-[13px] text-[#8a88ff]">
                            {row.aiLabel}
                          </span>
                          <span className="col-span-5 text-[13px] md:text-[14px] text-white/75 text-right">
                            {row.peopleLabel}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Detail comparison panel */}
                  <div className="lg:col-span-5 rounded-[8px] border border-white/12 bg-black p-8 flex flex-col gap-6">
                    <div className="text-[12px] uppercase tracking-[0.08em] text-white/40">
                      {currentAi.stage} · Detail
                    </div>
                    <div className="pb-6 border-b border-white/10">
                      <span className="inline-block text-[12px] uppercase tracking-[0.06em] text-[#5553e2] mb-2">
                        AI accelerates — {currentAi.aiLabel}
                      </span>
                      <p className="text-[16px] leading-[1.55] text-white/75">
                        {currentAi.aiText}
                      </p>
                    </div>
                    <div>
                      <span className="inline-block text-[12px] uppercase tracking-[0.06em] text-[#a4e253] mb-2">
                        People decide — {currentAi.peopleLabel}
                      </span>
                      <p className="text-[16px] leading-[1.55] text-white">
                        {currentAi.peopleText}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* 4 Values */}
            <section className="ps-group relative w-full bg-black py-24 md:py-32">
              <div className="w-full max-w-[1920px] mx-auto px-5 sm:px-7 lg:px-10 xl:px-14">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-14">
                  <h2 className="ps-item lg:col-span-6 font-display-wide text-white text-[clamp(2rem,3.8vw,3.4rem)] leading-[1.08] tracking-[-0.04em]">
                    Your ambition. Our obsession.
                  </h2>
                  <p className="ps-item lg:col-span-5 lg:col-start-8 text-[16px] leading-[1.55] text-white/55 self-end">
                    We don’t work at arm’s length. We join your team and bring
                    our experience of building and scaling digital products to
                    your knowledge of the industry.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 border-t border-l border-white/10">
                  {PROCESS_VALUES.map((v) => (
                    <div
                      key={v.num}
                      className="ps-item border-r border-b border-white/10 p-8 min-h-[260px] flex flex-col justify-between gap-10 hover:bg-[#0b0b0c] transition-colors"
                    >
                      <span className="font-mono text-[13px] text-[#5553e2]">
                        {v.num}
                      </span>
                      <div>
                        <h3 className="text-[22px] font-medium text-white tracking-[-0.025em] mb-2.5">
                          {v.title}
                        </h3>
                        <p className="text-[14px] leading-[1.55] text-white/55">
                          {v.body}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* 4-Step Interactive Framework */}
            <section
              id="ps-framework"
              className="ps-group relative w-full bg-[#070707] border-y border-white/10 py-24 md:py-32"
            >
              <div className="w-full max-w-[1920px] mx-auto px-5 sm:px-7 lg:px-10 xl:px-14">
                <div className="flex flex-wrap items-center justify-between gap-4 mb-12">
                  <span className="text-[13px] uppercase tracking-[0.08em] text-white/45">
                    How we work
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setActiveStage(
                          (s) => (s - 1 + PROCESS_FRAMEWORK.length) % PROCESS_FRAMEWORK.length
                        )
                      }
                      aria-label="Previous phase"
                      className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-colors cursor-pointer"
                    >
                      <ArrowLeft size={15} />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveStage((s) => (s + 1) % PROCESS_FRAMEWORK.length)
                      }
                      aria-label="Next phase"
                      className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center hover:bg-[#5553e2] hover:text-white transition-colors cursor-pointer"
                    >
                      <ArrowRight size={15} />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-10">
                  {PROCESS_FRAMEWORK.map((st, idx) => {
                    const active = idx === activeStage;
                    return (
                      <button
                        key={st.num}
                        type="button"
                        onClick={() => setActiveStage(idx)}
                        className={`text-left p-5 rounded-[6px] border transition-all cursor-pointer ${
                          active
                            ? "bg-white text-black border-white"
                            : "bg-black border-white/10 text-white/75 hover:border-white/25"
                        }`}
                      >
                        <span
                          className={`font-mono text-[12px] block mb-2 ${
                            active ? "text-[#5553e2]" : "text-white/40"
                          }`}
                        >
                          {st.num}
                        </span>
                        <span className="text-[18px] md:text-[20px] font-medium">
                          {st.title}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="rounded-[8px] border border-white/12 bg-black p-8 md:p-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
                  <div className="lg:col-span-8">
                    <span className="font-mono text-[13px] text-[#5553e2] block mb-4">
                      {currentStage.num} / 04
                    </span>
                    <h3 className="font-display-wide text-white text-[clamp(2.2rem,5vw,4.6rem)] leading-none tracking-[-0.04em] mb-6">
                      {currentStage.title}
                    </h3>
                    <p className="text-[18px] md:text-[22px] leading-[1.45] text-white/75 max-w-[46ch]">
                      {currentStage.body}
                    </p>
                  </div>
                  <div className="lg:col-span-4 flex flex-col gap-5 lg:items-end lg:text-right">
                    <div>
                      <span className="text-[11px] uppercase tracking-[0.08em] text-white/40 block mb-1.5">
                        Key output
                      </span>
                      <span className="text-[15px] text-white font-medium">
                        {currentStage.deliverable}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={openBooking}
                      className="f3-btn-solid h-12 px-6 text-[15px]"
                    >
                      <span>Start a project</span>
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </section>

            <Insights onOpenBooking={openBooking} />

            {/* 8 Process FAQs */}
            <section className="ps-group relative w-full bg-black py-24 md:py-32 border-t border-white/10">
              <div className="w-full max-w-[1920px] mx-auto px-5 sm:px-7 lg:px-10 xl:px-14">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                  <div className="lg:col-span-5 flex flex-col gap-6">
                    <h2 className="font-display-wide text-[clamp(2rem,3.6vw,3.2rem)] leading-[1.08] tracking-[-0.04em] text-white">
                      Curious to know more?
                    </h2>
                    <p className="text-[16px] leading-[1.55] text-white/55 max-w-[38ch]">
                      The questions new partners ask us most. Write anytime at{" "}
                      <a
                        href={`mailto:${BRAND.email}`}
                        className="text-white underline underline-offset-4"
                      >
                        {BRAND.email}
                      </a>
                      .
                    </p>
                    <button
                      type="button"
                      onClick={openBooking}
                      className="f3-btn-solid h-12 px-6 text-[15px] w-fit"
                    >
                      <span>Book a call</span>
                      <ArrowRight size={16} />
                    </button>
                  </div>

                  <div className="lg:col-span-7 border-t border-white/12">
                    {PROCESS_FAQS.map((faq, idx) => {
                      const open = openFaq === idx;
                      return (
                        <div key={faq.question} className="border-b border-white/12">
                          <button
                            type="button"
                            aria-expanded={open}
                            onClick={() => setOpenFaq(open ? null : idx)}
                            className="w-full py-5 md:py-6 flex items-center justify-between gap-4 text-left cursor-pointer"
                          >
                            <h3 className="text-[18px] md:text-[21px] font-medium text-white">
                              {faq.question}
                            </h3>
                            <span
                              className="shrink-0 w-9 h-9 rounded-full border border-white/18 flex items-center justify-center transition-all duration-300"
                              style={{
                                transform: open ? "rotate(180deg)" : "rotate(0deg)",
                                backgroundColor: open ? "#5553e2" : "transparent",
                                borderColor: open ? "#5553e2" : "rgba(255,255,255,0.18)",
                              }}
                            >
                              <ArrowDown size={15} />
                            </span>
                          </button>
                          <div
                            className="grid transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                            style={{
                              gridTemplateRows: open ? "1fr" : "0fr",
                              opacity: open ? 1 : 0,
                            }}
                          >
                            <div className="overflow-hidden">
                              <p className="pb-6 text-[15px] leading-[1.6] text-white/60 max-w-[58ch]">
                                {faq.answer}
                              </p>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </section>

            <ContactCTA onOpenBooking={openBooking} />
          </main>
        </div>
      )}
    </WorkPageShell>
  );
}
