"use client";

import React, { useState } from "react";
import { CASE_STUDIES, CaseStudy, TESTIMONIALS } from "@/lib/data";
import { ArrowLeft, ArrowRight } from "./Icons";

interface TestimonialsProps {
  onSelectCase: (cs: CaseStudy) => void;
}

export default function Testimonials({ onSelectCase }: TestimonialsProps) {
  const [index, setIndex] = useState(0);
  const [fading, setFading] = useState(false);

  const total = TESTIMONIALS.length;
  const active = TESTIMONIALS[index];

  const changeSlide = (nextIdx: number) => {
    const wrapped = (nextIdx + total) % total;
    setFading(true);
    window.setTimeout(() => {
      setIndex(wrapped);
      setFading(false);
    }, 180);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === "ArrowLeft") changeSlide(index - 1);
    if (e.key === "ArrowRight") changeSlide(index + 1);
  };

  const linkedCase =
    CASE_STUDIES.find((c) => c.id === active.caseId) ?? CASE_STUDIES[0];

  return (
    <section
      id="testimonials"
      className="relative w-full bg-black text-white py-24 md:py-32"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      aria-label="Client reviews carousel"
    >
      <div className="f3-container">
        {/* Header row */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-white/10 mb-12 md:mb-16">
          <h2 className="text-[22px] md:text-[24px] leading-none tracking-[-0.32px] font-normal text-white">
            Client reviews{" "}
            <span className="text-white/40 tabular-nums">(15)</span>
          </h2>
          <button
            type="button"
            onClick={() => onSelectCase(linkedCase)}
            className="f3-btn-outline"
          >
            <span>All reviews</span>
            <ArrowRight />
          </button>
        </div>

        {/* 2-column body */}
        <div
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch transition-opacity duration-200"
          style={{ opacity: fading ? 0.25 : 1 }}
        >
          {/* Left portrait (522x640, aspect 0.82) */}
          <div className="lg:col-span-5">
            <div className="relative w-full aspect-[0.82] rounded-[4px] overflow-hidden bg-[#0d0d0d]">
              <img
                src={active.portrait}
                alt={`${active.author}, ${active.company}`}
                className="w-full h-full object-cover object-top"
              />
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(0,0,0,0) 65%, rgba(0,0,0,0.55) 100%)",
                }}
              />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-[13px] text-white/80">
                <span>{active.company}</span>
                <span className="text-white/50">Verified Clutch review</span>
              </div>
            </div>
          </div>

          {/* Right quote + metrics + controls */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-10">
            <div>
              <blockquote className="text-[24px] sm:text-[28px] md:text-[32px] leading-[1.22] tracking-[-0.03em] text-white font-normal max-w-[26ch]">
                “{active.quote}”
              </blockquote>

              <div className="mt-8">
                <div className="text-[16px] font-medium text-white">
                  {active.author}
                </div>
                <div className="text-[14px] text-white/50 mt-0.5">
                  {active.role}, {active.company}
                </div>
              </div>
            </div>

            {/* 3-column metrics strip */}
            <div className="grid grid-cols-3 gap-4 sm:gap-8 py-8 border-t border-b border-white/10">
              {active.metrics.map((m) => (
                <div key={m.label}>
                  <div className="text-[22px] sm:text-[28px] md:text-[32px] leading-[1.1] tracking-[-0.03em] text-white tabular-nums">
                    {m.value}
                  </div>
                  <p className="text-[12px] sm:text-[13px] text-white/45 mt-2 leading-snug">
                    {m.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Bottom Controls */}
            <div className="flex flex-wrap items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => changeSlide(index - 1)}
                    aria-label="Previous testimonial"
                    className="w-11 h-11 rounded-full border border-white/25 text-white flex items-center justify-center hover:bg-white hover:text-black transition-colors cursor-pointer"
                  >
                    <ArrowLeft />
                  </button>
                  <button
                    type="button"
                    onClick={() => changeSlide(index + 1)}
                    aria-label="Next testimonial"
                    className="w-11 h-11 rounded-full bg-white text-black border border-white flex items-center justify-center hover:bg-transparent hover:text-white transition-colors cursor-pointer"
                  >
                    <ArrowRight />
                  </button>
                </div>

                <span className="text-[14px] tabular-nums text-white/50 ml-1">
                  <span className="text-white">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  /{String(total).padStart(2, "0")}
                </span>
              </div>

              <button
                type="button"
                onClick={() => onSelectCase(linkedCase)}
                className="inline-flex items-center gap-2 text-[15px] text-[#5553e2] hover:text-white transition-colors cursor-pointer group"
              >
                <span>Read the case study</span>
                <ArrowRight className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
