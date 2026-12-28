"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SERVICES } from "@/lib/data";
import { ArrowRight, ServiceIllustration } from "./Icons";

gsap.registerPlugin(ScrollTrigger);

interface ServicesProps {
  onOpenBooking: () => void;
}

export default function Services({ onOpenBooking }: ServicesProps) {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from(".svc-intro-anim", {
        y: 34,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 78%",
          once: true,
        },
      });

      gsap.from(".svc-card", {
        y: 48,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".svc-grid",
          start: "top 82%",
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative w-full bg-black py-24 md:py-32 lg:py-36"
    >
      <div className="f3-container">
        {/* Top 2-column intro */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-16 md:mb-24">
          <div className="lg:col-span-4 svc-intro-anim">
            <h2
              id="svc-label"
              className="font-display-wide text-[20px] leading-[28px] text-white/50 tracking-[-0.01em]"
            >
              What we do
            </h2>
          </div>

          <div className="lg:col-span-8 svc-intro-anim max-w-[780px]">
            <p className="text-[22px] md:text-[26px] lg:text-[28px] leading-[1.35] tracking-[-0.02em] text-white font-normal">
              We bring clarity to ambitious products. Strategy, design and
              engineering sit in one team, held to one standard. What we ship
              holds up at scale.
            </p>
            <div className="mt-8">
              <button
                type="button"
                onClick={onOpenBooking}
                className="f3-btn-outline"
              >
                <span>See all services</span>
                <ArrowRight />
              </button>
            </div>
          </div>
        </div>

        {/* 4-column card grid (#0d0d0d cards, 568px tall desktop, isometric SVG) */}
        <div className="svc-grid grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 md:gap-5">
          {SERVICES.map((svc) => (
            <article
              key={svc.id}
              onClick={onOpenBooking}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onOpenBooking();
                }
              }}
              className="svc-card group rounded-[4px] p-8 md:p-10 min-h-[420px] md:min-h-[520px] xl:min-h-[568px] flex flex-col justify-between gap-8 border border-white/[0.04] cursor-pointer"
            >
              {/* Isometric SVG wireframe illustration */}
              <div className="pt-2 pb-4 flex items-center justify-center">
                <ServiceIllustration id={svc.id} />
              </div>

              {/* Content with aligned baselines across columns */}
              <div className="flex flex-col flex-1 justify-between gap-4 pt-2 border-t border-white/10">
                <div className="flex items-center justify-between gap-3 pt-4">
                  <h3 className="text-[26px] md:text-[28px] leading-[1.2] tracking-[-0.03em] font-medium text-white">
                    {svc.title}
                  </h3>
                  <ArrowRight className="svc-arrow text-[#5553e2]" />
                </div>

                <p className="text-[16px] leading-[22.4px] tracking-[-0.32px] text-white/50 flex-1">
                  {svc.description}
                </p>

                <div className="pt-4 mt-auto border-t border-white/10 flex flex-wrap gap-x-4 gap-y-1.5">
                  {svc.deliverables.map((d) => (
                    <span
                      key={d}
                      className="text-[12px] tracking-[-0.01em] text-white/40 group-hover:text-white/65 transition-colors"
                    >
                      {d}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
