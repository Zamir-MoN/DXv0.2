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
      const rows = gsap.utils.toArray<HTMLElement>(".wv-row");

      rows.forEach((row) => {
        const media = row.querySelector(".wv-media");
        const img = row.querySelector(".wv-img");
        const texts = row.querySelectorAll(".wv-text-anim");

        if (media) {
          gsap.fromTo(
            media,
            { clipPath: "inset(6% 0% 0% 0% round 6px)", opacity: 0.85 },
            {
              clipPath: "inset(0% 0% 0% 0% round 6px)",
              opacity: 1,
              duration: 0.95,
              ease: "power3.out",
              scrollTrigger: {
                trigger: row,
                start: "top 82%",
                once: true,
              },
            }
          );
        }

        if (img) {
          gsap.fromTo(
            img,
            { yPercent: -4 },
            {
              yPercent: 4,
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
            y: 24,
            opacity: 0,
            duration: 0.8,
            stagger: 0.07,
            ease: "power3.out",
            scrollTrigger: {
              trigger: row,
              start: "top 80%",
              once: true,
            },
          });
        }
      });

      // Smooth sticky card-stacking depth on desktop: previous card recedes gently as the next stacks over it
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        rows.forEach((row, idx) => {
          const nextRow = rows[idx + 1];
          const inner = row.querySelector(".wv-stack-inner");
          if (!nextRow || !inner) return;

          gsap.fromTo(
            inner,
            { scale: 1, opacity: 1, y: 0 },
            {
              scale: 0.93,
              opacity: 0.28,
              y: -22,
              ease: "none",
              force3D: true,
              scrollTrigger: {
                trigger: nextRow,
                start: "top 95%",
                end: "top 8%",
                scrub: true,
                invalidateOnRefresh: true,
              },
            }
          );
        });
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

      <div className="w-full max-w-[1920px] mx-auto px-5 sm:px-7 lg:pl-10 lg:pr-6 xl:pl-12 xl:pr-8">
        <div className="flex flex-col gap-20 md:gap-28 lg:gap-16">
          {CASE_STUDIES.map((cs, idx) => (
            <article
              key={cs.id}
              className="wv-row relative bg-black lg:sticky lg:top-0 lg:min-h-screen lg:flex lg:items-center lg:py-6"
              style={{ zIndex: 10 + idx }}
            >
              <div className="wv-stack-inner w-full grid grid-cols-1 lg:grid-cols-[minmax(250px,24%)_1fr] gap-8 lg:gap-8 xl:gap-10 items-stretch origin-top will-change-transform">
                {/* Left Info Column — full-height split matching reference: title/desc top, stats pinned flush bottom */}
                <div className="flex flex-col justify-between gap-10 lg:pt-14 lg:pb-6 lg:pr-4">
                  <div className="flex flex-col gap-5">
                    <span className="wv-text-anim text-[17px] md:text-[18px] leading-[1.3] tracking-[-0.02em] text-white/75">
                      {cs.client}
                    </span>
                    <h3 className="wv-text-anim text-[28px] md:text-[32px] leading-[1.15] tracking-[-0.03em] font-semibold text-white max-w-[15ch]">
                      <button
                        type="button"
                        onClick={() => onSelectCase(cs)}
                        className="text-left hover:text-white/85 transition-colors cursor-pointer"
                      >
                        {cs.headline}
                      </button>
                    </h3>
                    <p className="wv-text-anim text-[14px] md:text-[15px] leading-[1.52] tracking-[-0.015em] text-white/50 max-w-[26ch]">
                      {cs.description}
                    </p>
                  </div>

                  {/* Stats anchored cleanly to the very bottom edge aligned with the image */}
                  <div className="wv-text-anim grid grid-cols-2 lg:grid-cols-1">
                    {cs.stats.map((st, sIdx) => (
                      <div
                        key={st.label}
                        className={
                          sIdx > 0
                            ? "lg:pt-6 lg:mt-6 lg:border-t lg:border-white/12 pl-4 lg:pl-0 border-l border-white/12 lg:border-l-0"
                            : ""
                        }
                      >
                        <div className="text-[30px] md:text-[34px] leading-[1.1] tracking-[-0.03em] text-white font-normal tabular-nums">
                          {st.value}
                        </div>
                        <p className="text-[13px] leading-[1.4] text-white/50 mt-2 max-w-[24ch]">
                          {st.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right Large Media Column — tall, wide editorial frame filling viewport with tight side margins */}
                <div className="w-full">
                  <button
                    type="button"
                    onClick={() => onSelectCase(cs)}
                    onMouseEnter={() => setCursorActive(true)}
                    onMouseLeave={() => setCursorActive(false)}
                    className="wv-media group relative block w-full aspect-[4/3] lg:aspect-auto lg:h-[calc(100vh-48px)] lg:min-h-[600px] lg:max-h-[940px] rounded-[6px] overflow-hidden bg-[#0d0d0d] cursor-pointer text-left"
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
                          "linear-gradient(180deg, rgba(0,0,0,0.42) 0%, rgba(0,0,0,0) 24%, rgba(0,0,0,0) 70%, rgba(0,0,0,0.52) 100%)",
                      }}
                    />

                    {/* Client wordmark top-left */}
                    <span className="absolute top-6 left-6 md:top-7 md:left-7 font-display-wide uppercase text-[17px] md:text-[21px] font-semibold tracking-[0.03em] text-white drop-shadow">
                      {cs.client}
                    </span>

                    {/* Solid #f43d06 orange industry badge top-right */}
                    <span className="absolute top-6 right-6 md:top-7 md:right-7 px-3.5 py-2 rounded-[3px] bg-[#f43d06] text-white text-[13px] font-medium leading-none tracking-[-0.01em]">
                      {cs.industry}
                    </span>

                    {/* Dark rectangular service tags bottom-right */}
                    <div className="absolute bottom-6 right-6 md:bottom-7 md:right-7 flex flex-wrap justify-end gap-2">
                      {cs.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3.5 py-2 rounded-[4px] bg-black/82 border border-white/10 text-white text-[12px] md:text-[13px] font-medium leading-none tracking-[-0.01em]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </button>
                </div>
              </div>
            </article>
          ))}

          {/* Closing statement stacks smoothly over the final case study (TripleKey) */}
          <div
            className="wv-row relative bg-black lg:sticky lg:top-0 lg:min-h-screen flex items-center justify-center py-24 lg:py-0"
            style={{ zIndex: 10 + CASE_STUDIES.length }}
          >
            <div className="wv-stack-inner flex flex-col items-center text-center gap-9 md:gap-10 origin-center will-change-transform">
              <p className="wv-text-anim text-[20px] sm:text-[24px] md:text-[26px] leading-[1.35] tracking-[-0.025em] text-white font-normal max-w-[38ch]">
                Curiosity starts the work. Craft finishes it.
                <br />
                Strategy, design, engineering and growth,
                <br />
                from the first question to the shipped product.
              </p>
              <div className="wv-text-anim">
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
          </div>
        </div>
      </div>
    </section>
  );
}
