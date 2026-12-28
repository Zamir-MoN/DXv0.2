"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AWARDS_GRID } from "@/lib/data";
import { AwardMark } from "./Icons";

gsap.registerPlugin(ScrollTrigger);

/**
 * Format-3 Awards & Recognition section:
 * - Centered Sohne Breit 64px heading layered directly over giant outlined odometer counter "40"
 * - 5-column hairline grid with hover lift overlay and spanning "40 — Awards and counting" summary cell
 */
export default function Awards() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const tensReelRef = useRef<HTMLDivElement | null>(null);
  const onesReelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      if (tensReelRef.current && onesReelRef.current) {
        gsap.fromTo(
          tensReelRef.current,
          { yPercent: 0 },
          {
            yPercent: -80, // slides 0 -> 4 (5 items, step 20%)
            duration: 1.4,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 72%",
              once: true,
            },
          }
        );

        gsap.fromTo(
          onesReelRef.current,
          { yPercent: 0 },
          {
            yPercent: -90, // rolls through 0..9 back to 0
            duration: 1.65,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 72%",
              once: true,
            },
          }
        );
      }

      gsap.from(".aw-cell", {
        opacity: 0,
        y: 20,
        duration: 0.7,
        stagger: { amount: 0.55, from: "start" },
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".aw-grid",
          start: "top 80%",
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="awards"
      ref={sectionRef}
      className="relative w-full bg-black text-white py-24 md:py-32 lg:py-40 overflow-hidden"
    >
      <div className="f3-container">
        {/* Centered Header layered directly over giant outlined odometer 40 */}
        <div className="relative flex items-center justify-center min-h-[240px] md:min-h-[340px] mb-12 md:mb-16">
          {/* Odometer outlined numeral — anchored items-start so yPercent slides digits cleanly inside the 1em mask */}
          <div
            className="aw-outline-num flex items-start justify-center text-[180px] sm:text-[260px] md:text-[340px] lg:text-[358px] leading-[1] tracking-[-0.04em] overflow-hidden h-[1em]"
            aria-hidden="true"
          >
            <div ref={tensReelRef} className="flex flex-col will-change-transform">
              {["0", "1", "2", "3", "4"].map((d) => (
                <span key={d} className="h-[1em] shrink-0 flex items-center justify-center">
                  {d}
                </span>
              ))}
            </div>
            <div ref={onesReelRef} className="flex flex-col will-change-transform">
              {["0", "1", "2", "3", "4", "5", "6", "7", "8", "0"].map((d, i) => (
                <span key={`${d}-${i}`} className="h-[1em] shrink-0 flex items-center justify-center">
                  {d}
                </span>
              ))}
            </div>
          </div>

          {/* Foreground heading */}
          <h2 className="font-display-wide absolute z-10 text-center text-[clamp(2rem,4.6vw,4rem)] leading-[1.1] tracking-[-0.04em] text-white max-w-[14ch]">
            Awards &amp; recognition
          </h2>
        </div>

        {/* 5-column hairline grid */}
        <div className="aw-grid grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 border-t border-l border-white/10">
          {AWARDS_GRID.map((item) => (
            <div
              key={item.name}
              className="aw-cell group relative h-[168px] md:h-[200px] border-r border-b border-white/10 p-6 flex flex-col justify-between overflow-hidden transition-colors duration-300 hover:bg-[#0d0d0d]"
            >
              <div className="flex items-start justify-between">
                <span className="text-white/55 group-hover:text-white transition-colors">
                  <AwardMark name={item.name} />
                </span>
                <span className="text-[13px] tabular-nums text-white/40 group-hover:text-[#5553e2] transition-colors">
                  × {item.count}
                </span>
              </div>

              <div className="transform translate-y-1 group-hover:translate-y-0 transition-transform duration-300 ease-out">
                <div className="text-[15px] md:text-[16px] font-medium text-white/85 group-hover:text-white leading-snug">
                  {item.name}
                </div>
                <div className="text-[12px] text-white/40 mt-0.5 opacity-80 group-hover:opacity-100 transition-opacity">
                  {item.category}
                </div>
              </div>
            </div>
          ))}

          {/* Spanning summary cell: 40 — Awards and counting */}
          <div className="aw-cell col-span-2 h-[168px] md:h-[200px] border-r border-b border-white/10 p-8 flex flex-col justify-between bg-[#070707]">
            <span className="text-[12px] uppercase tracking-[0.06em] text-white/40">
              Total honors
            </span>
            <div className="flex items-baseline gap-4">
              <span className="font-display-wide text-[44px] md:text-[56px] leading-none text-white tabular-nums">
                40
              </span>
              <span className="text-[15px] md:text-[17px] text-white/60">
                — Awards and counting
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
