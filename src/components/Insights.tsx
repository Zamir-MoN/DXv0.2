"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { INSIGHTS } from "@/lib/data";
import { ArrowRight } from "./Icons";

gsap.registerPlugin(ScrollTrigger);

interface InsightsProps {
  onOpenBooking: () => void;
}

export default function Insights({ onOpenBooking }: InsightsProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const featured = INSIGHTS[0];
  const secondary = INSIGHTS.slice(1);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from(".ins-anim", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 78%",
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="insights"
      ref={sectionRef}
      className="relative w-full bg-black text-white py-24 md:py-32"
    >
      <div className="f3-container">
        {/* Header row */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-white/10 mb-12 md:mb-16">
          <h2 className="text-[22px] md:text-[24px] leading-none tracking-[-0.32px] font-normal text-white">
            Insights <span className="text-white/40 tabular-nums">(52)</span>
          </h2>
          <button
            type="button"
            onClick={onOpenBooking}
            className="f3-btn-outline"
          >
            <span>All insights</span>
            <ArrowRight />
          </button>
        </div>

        {/* Asymmetric 2-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left Featured Card (744x577, aspect 1.29) */}
          <article className="ins-anim lg:col-span-7 group">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                onOpenBooking();
              }}
              className="block"
            >
              <div className="relative w-full aspect-[1.29] rounded-[4px] overflow-hidden bg-[#0d0d0d]">
                <img
                  src={featured.image}
                  alt={featured.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  loading="lazy"
                />
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(0,0,0,0) 60%, rgba(0,0,0,0.65) 100%)",
                  }}
                />
                <span className="absolute bottom-5 left-5 px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-[12px] text-white">
                  {featured.category}
                </span>
                <span className="absolute bottom-5 right-5 text-[13px] text-white/75">
                  {featured.date}
                </span>
              </div>

              <h3 className="mt-6 text-[26px] md:text-[32px] leading-[1.2] tracking-[-0.03em] font-medium text-white">
                <span className="f3-underline-sweep">{featured.title}</span>
              </h3>
              <p className="mt-2.5 text-[16px] leading-[22.4px] tracking-[-0.32px] text-white/55 max-w-[46ch]">
                {featured.excerpt}
              </p>
            </a>
          </article>

          {/* Right 3 Stacked Compact Horizontal Cards */}
          <div className="lg:col-span-5 flex flex-col divide-y divide-white/10">
            {secondary.map((item) => (
              <article
                key={item.id}
                className="ins-anim group py-6 first:pt-0 last:pb-0"
              >
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenBooking();
                  }}
                  className="grid grid-cols-12 gap-5 items-start"
                >
                  <div className="col-span-5 relative aspect-[1.18] rounded-[4px] overflow-hidden bg-[#0d0d0d]">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      loading="lazy"
                    />
                    <span className="absolute bottom-2.5 left-2.5 px-2.5 py-1 rounded-full bg-black/65 backdrop-blur-md border border-white/12 text-[11px] text-white">
                      {item.category}
                    </span>
                  </div>

                  <div className="col-span-7 flex flex-col gap-2">
                    <span className="text-[12px] text-white/45">{item.date}</span>
                    <h3 className="text-[17px] md:text-[18px] leading-[1.28] tracking-[-0.02em] font-medium text-white">
                      <span className="f3-underline-sweep">{item.title}</span>
                    </h3>
                    <p className="text-[13px] md:text-[14px] leading-[1.4] text-white/45 line-clamp-3">
                      {item.excerpt}
                    </p>
                  </div>
                </a>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
