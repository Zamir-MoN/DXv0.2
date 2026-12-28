"use client";

import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CASE_STUDIES, CaseStudy } from "@/lib/data";
import { ArrowRight } from "./Icons";

gsap.registerPlugin(ScrollTrigger);

interface CaseStudiesProps {
  onSelectCase: (caseStudy: CaseStudy) => void;
}

export default function CaseStudies({ onSelectCase }: CaseStudiesProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const [cursorActive, setCursorActive] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".wv-row").forEach((row) => {
        const media = row.querySelector(".wv-media");
        const img = row.querySelector(".wv-img");
        const texts = row.querySelectorAll(".wv-text-anim");

        if (media) {
          gsap.fromTo(
            media,
            { clipPath: "inset(8% 0% 0% 0% round 4px)", opacity: 0.7 },
            {
              clipPath: "inset(0% 0% 0% 0% round 4px)",
              opacity: 1,
              duration: 1.05,
              ease: "power3.out",
              scrollTrigger: {
                trigger: row,
                start: "top 78%",
                once: true,
              },
            }
          );
        }

        if (img) {
          gsap.fromTo(
            img,
            { yPercent: -5 },
            {
              yPercent: 5,
              ease: "none",
              scrollTrigger: {
                trigger: row,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        }

        if (texts.length) {
          gsap.from(texts, {
            y: 28,
            opacity: 0,
            duration: 0.85,
            stagger: 0.08,
            ease: "power3.out",
            scrollTrigger: {
              trigger: row,
              start: "top 76%",
              once: true,
            },
          });
        }
      });
    }, el);

    return () => ctx.revert();
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!cursorRef.current || e.pointerType !== "mouse") return;
    cursorRef.current.style.transform = `translate3d(${e.clientX + 16}px, ${e.clientY - 12}px, 0)`;
  };

  return (
    <section
      id="work-v"
      ref={sectionRef}
      className="relative w-full bg-black py-16 md:py-24 lg:py-32"
      onPointerMove={handlePointerMove}
    >
      {/* Custom electric-purple hover cursor badge (#wv-cursor) */}
      <div
        ref={cursorRef}
        className="hidden lg:flex fixed top-0 left-0 items-center justify-center px-3 h-7 rounded-[4px] bg-[#5553e2] text-white text-[12px] font-medium tracking-[-0.01em] pointer-events-none transition-opacity duration-200"
        style={{
          zIndex: "var(--z-cursor)",
          opacity: cursorActive ? 1 : 0,
        }}
        aria-hidden="true"
      >
        View →
      </div>

      <div className="f3-container">
        <div className="flex flex-col gap-28 md:gap-40 lg:gap-48">
          {CASE_STUDIES.map((cs) => (
            <article
              key={cs.id}
              className="wv-row grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
            >
              {/* Left Info Column (~255-320px sticky on desktop) */}
              <div className="lg:col-span-4 xl:col-span-3 lg:sticky lg:top-28 flex flex-col justify-between gap-8 lg:min-h-[420px]">
                <div className="flex flex-col gap-4">
                  <span className="wv-text-anim text-[18px] md:text-[20px] leading-[28px] tracking-[-0.4px] text-white/70">
                    {cs.client}
                  </span>
                  <h3 className="wv-text-anim text-[28px] md:text-[32px] leading-[1.2] tracking-[-0.96px] font-medium text-white">
                    <button
                      type="button"
                      onClick={() => onSelectCase(cs)}
                      className="text-left f3-underline-sweep cursor-pointer"
                    >
                      {cs.headline}
                    </button>
                  </h3>
                  <p className="wv-text-anim text-[16px] leading-[22.4px] tracking-[-0.32px] text-white/50">
                    {cs.description}
                  </p>
                </div>

                {/* Stats */}
                <div className="wv-text-anim grid grid-cols-2 lg:grid-cols-1 gap-6 pt-6 border-t border-white/10">
                  {cs.stats.map((st) => (
                    <div key={st.label}>
                      <div className="text-[28px] md:text-[32px] leading-[1.15] tracking-[-0.96px] text-white font-normal tabular-nums">
                        {st.value}
                      </div>
                      <p className="text-[13px] leading-[1.35] text-white/45 mt-1 max-w-[230px]">
                        {st.label}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="wv-text-anim">
                  <button
                    type="button"
                    onClick={() => onSelectCase(cs)}
                    className="inline-flex items-center gap-2 text-[15px] text-[#5553e2] hover:text-white transition-colors cursor-pointer group"
                  >
                    <span>Read the case study</span>
                    <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>

              {/* Right Large Media Column (aspect ~0.98 editorial frame) */}
              <div className="lg:col-span-8 xl:col-span-9">
                <button
                  type="button"
                  onClick={() => onSelectCase(cs)}
                  onMouseEnter={() => setCursorActive(true)}
                  onMouseLeave={() => setCursorActive(false)}
                  className="wv-media group relative block w-full aspect-[4/4.08] md:aspect-[1/0.98] rounded-[4px] overflow-hidden bg-[#0d0d0d] cursor-pointer text-left"
                  aria-label={`View ${cs.client} case study`}
                >
                  <img
                    src={cs.image}
                    alt={`${cs.client} — ${cs.headline}`}
                    className="wv-img w-full h-[112%] -mt-[6%] object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    loading="lazy"
                  />

                  {/* Subtle top/bottom vignette for badge readability */}
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(0,0,0,0.48) 0%, rgba(0,0,0,0) 28%, rgba(0,0,0,0) 68%, rgba(0,0,0,0.58) 100%)",
                    }}
                  />

                  {/* Client wordmark top-left */}
                  <span className="absolute top-6 left-6 font-display-wide text-[16px] md:text-[20px] tracking-[-0.03em] text-white drop-shadow">
                    {cs.client}
                  </span>

                  {/* Solid #f43d06 orange industry badge top-right */}
                  <span className="absolute top-6 right-6 px-3 py-1.5 rounded-[4px] bg-[#f43d06] text-white text-[13px] md:text-[14px] leading-none tracking-[-0.28px]">
                    {cs.industry}
                  </span>

                  {/* Dark translucent service pills bottom-right */}
                  <div className="absolute bottom-6 right-6 flex flex-wrap justify-end gap-2">
                    {cs.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1.5 rounded-full bg-black/55 backdrop-blur-md border border-white/15 text-white/90 text-[12px] md:text-[13px] tracking-[-0.01em]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Closing statement under case studies — centered matching reference */}
        <div className="mt-28 md:mt-40 py-20 md:py-28 flex flex-col items-center text-center gap-9 md:gap-10">
          <p className="text-[20px] sm:text-[24px] md:text-[26px] leading-[1.35] tracking-[-0.025em] text-white font-normal max-w-[38ch]">
            Curiosity starts the work. Craft finishes it.
            <br />
            Strategy, design, engineering and growth,
            <br />
            from the first question to the shipped product.
          </p>
          <button
            type="button"
            onClick={() => onSelectCase(CASE_STUDIES[0])}
            className="f3-btn-solid"
          >
            <span>See the work</span>
            <ArrowRight />
          </button>
        </div>
      </div>
    </section>
  );
}
