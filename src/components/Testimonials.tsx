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
      className="relative w-full bg-black text-white py-20 md:py-24 lg:py-28"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      aria-label="Client reviews carousel"
    >
      <div className="w-full max-w-[1920px] mx-auto px-5 sm:px-7 lg:px-10 xl:px-14">
        {/* Header row: large editorial headline with superscript (15), no bottom divider */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10 md:mb-14">
          <h2 className="text-[clamp(2.2rem,4.1vw,4rem)] leading-[1.02] tracking-[-0.04em] font-normal text-white">
            Client reviews
            <sup className="text-[0.4em] font-normal text-white/55 tracking-[-0.02em] ml-2 align-super tabular-nums">
              (15)
            </sup>
          </h2>
          <button
            type="button"
            onClick={() => onSelectCase(linkedCase)}
            className="f3-btn-outline h-12 px-6 text-[14px]"
          >
            <span>All reviews</span>
            <ArrowRight />
          </button>
        </div>

        {/* 2-column body — sized cleanly to fit inside one viewport */}
        <div
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 xl:gap-20 items-stretch transition-opacity duration-200"
          style={{ opacity: fading ? 0.25 : 1 }}
        >
          {/* Left clean editorial showcase image (matches reference square-ish proportions) */}
          <div className="lg:col-span-5">
            <div className="relative w-full aspect-[1/1.02] lg:max-h-[calc(100vh-230px)] lg:min-h-[460px] rounded-[4px] overflow-hidden bg-[#0d0d0d]">
              <img
                src={linkedCase.image}
                alt={`${linkedCase.client} project showcase for ${active.author}`}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </div>

          {/* Right quote + circular avatar + metrics + controls aligned to bottom of image */}
          <div className="lg:col-span-7 flex flex-col justify-end gap-10 lg:gap-12">
            <div className="flex flex-col gap-7">
              <blockquote className="text-[24px] sm:text-[28px] md:text-[32px] lg:text-[34px] leading-[1.2] tracking-[-0.03em] text-white font-medium max-w-[26ch]">
                “{active.quote}”
              </blockquote>

              {/* Author row with circular headshot avatar */}
              <div className="flex items-center gap-4">
                <img
                  src={active.portrait}
                  alt={active.author}
                  className="w-12 h-12 rounded-full object-cover object-top shrink-0 bg-[#1a1a1a]"
                />
                <div>
                  <div className="text-[15px] font-medium text-white leading-snug">
                    {active.author}
                  </div>
                  <div className="text-[13px] md:text-[14px] text-white/50 mt-0.5 leading-snug">
                    {active.role}, {active.company}
                  </div>
                </div>
              </div>
            </div>

            {/* 3-column metrics strip (bottom divider only matching reference) */}
            <div className="grid grid-cols-3 gap-5 sm:gap-8 pb-8 border-b border-white/12">
              {active.metrics.map((m) => (
                <div key={m.label}>
                  <div className="text-[22px] sm:text-[28px] md:text-[32px] leading-[1.1] tracking-[-0.03em] text-white tabular-nums">
                    {m.value}
                  </div>
                  <p className="text-[12px] sm:text-[13px] text-white/50 mt-2 leading-snug max-w-[20ch]">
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

                <span className="text-[13px] md:text-[14px] tabular-nums text-white/55 ml-2">
                  <span className="text-white">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  /{String(total).padStart(2, "0")}
                </span>
              </div>

              <button
                type="button"
                onClick={() => onSelectCase(linkedCase)}
                className="inline-flex items-center gap-2 text-[14px] md:text-[15px] text-[#5553e2] hover:text-white transition-colors cursor-pointer group"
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
