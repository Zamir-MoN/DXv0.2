"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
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

        {/* 4-column card grid matching reference: tall sleek cards, crisp white isometric SVGs, hover arrow */}
        <div className="svc-grid grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 md:gap-5">
          {SERVICES.map((svc) => (
            <Link
              key={svc.id}
              href={svc.href}
              className="svc-card group relative rounded-[4px] bg-[#0c0c0c] hover:bg-[#131315] p-9 md:p-10 min-h-[450px] md:min-h-[530px] xl:min-h-[590px] flex flex-col justify-between gap-8 border border-white/[0.04] hover:border-white/[0.12] transition-all duration-300 ease-out cursor-pointer"
            >
              {/* Centered crisp monochrome isometric wireframe illustration */}
              <div className="flex-1 flex items-center justify-center pt-4 pb-6 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-2">
                <ServiceIllustration id={svc.id} />
              </div>

              {/* Clean bottom typography: aligned horizontal baselines across all 4 cards */}
              <div className="flex flex-col gap-3.5 transition-transform duration-300 ease-out group-hover:-translate-y-1">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-[26px] md:text-[28px] leading-[1.15] tracking-[-0.03em] font-semibold text-white">
                    {svc.title}
                  </h3>
                  <ArrowRight className="w-5 h-5 text-white shrink-0 opacity-0 -translate-x-2 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100 group-hover:translate-x-0" />
                </div>

                <p className="text-[15px] leading-[1.48] tracking-[-0.015em] text-white/50 group-hover:text-white/65 transition-colors duration-300 min-h-[4.45em]">
                  {svc.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
