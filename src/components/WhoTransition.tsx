"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TEAM_GALLERY } from "@/lib/data";
import { ArrowRight } from "./Icons";
import GridShaperSvg from "./GridShaperSvg";

gsap.registerPlugin(ScrollTrigger);

interface WhoTransitionProps {
  onOpenBooking: () => void;
}

/**
 * Super-smooth pinned portal transition (#to-white) + #who section:
 * 1. On pure #000000, hairline #ebe8e1 strokes of D and X draw smoothly in
 * 2. Solid #ebe8e1 interiors fill in as strokes dissolve
 * 3. D gracefully drifts left & fades out while X glides smoothly to the exact center (950 -> 650)
 * 4. Centered X zooms massively (scale 1 -> 34) straight into the viewer, filling the screen
 * 5. Seamless cross-fade to pure #ffffff reveals giant horizontal "WHO WE ARE" + 7 B&W studio photos
 */
export default function WhoTransition({ onOpenBooking }: WhoTransitionProps) {
  const pinRef = useRef<HTMLDivElement | null>(null);
  const gridWrapRef = useRef<HTMLDivElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const bgWhiteRef = useRef<HTMLDivElement | null>(null);
  const marqueeRef = useRef<HTMLDivElement | null>(null);
  const galleryRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const pin = pinRef.current;
    const svg = svgRef.current;
    const gridWrap = gridWrapRef.current;
    if (!pin || !svg || !gridWrap) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const dStroke = svg.querySelector("#d-stroke") as SVGGeometryElement | null;
      const xStroke = svg.querySelector("#x-stroke") as SVGGeometryElement | null;
      const dFill = svg.querySelector("#d-fill");
      const xFill = svg.querySelector("#x-fill");
      const groupD = svg.querySelector(".gs-d");
      const groupX = svg.querySelector(".gs-x");

      if (dStroke) {
        const len = typeof dStroke.getTotalLength === "function" ? dStroke.getTotalLength() : 2600;
        gsap.set(dStroke, { strokeDasharray: len, strokeDashoffset: len, opacity: 1 });
      }
      if (xStroke) {
        const len = typeof xStroke.getTotalLength === "function" ? xStroke.getTotalLength() : 2600;
        gsap.set(xStroke, { strokeDasharray: len, strokeDashoffset: len, opacity: 1 });
      }
      if (dFill) gsap.set(dFill, { opacity: 0 });
      if (xFill) gsap.set(xFill, { opacity: 0 });
      if (groupX) gsap.set(groupX, { x: 0 });
      gsap.set(gridWrap, { scale: 1, transformOrigin: "center center", force3D: true });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: pin,
          start: "top top",
          end: "+=4400",
          pin: true,
          scrub: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // Step 1: Hairline #ebe8e1 strokes of D and X draw smoothly in
      if (dStroke) {
        tl.to(dStroke, { strokeDashoffset: 0, duration: 0.12, ease: "power2.inOut" }, 0);
      }
      if (xStroke) {
        tl.to(xStroke, { strokeDashoffset: 0, duration: 0.12, ease: "power2.inOut" }, 0.01);
      }

      // Step 2: Solid #ebe8e1 fills flood in cleanly
      if (dFill && xFill) {
        tl.to([dFill, xFill], { opacity: 1, duration: 0.07, ease: "power2.out" }, 0.1);
      }
      if (dStroke && xStroke) {
        tl.to([dStroke, xStroke], { opacity: 0, duration: 0.05, ease: "power1.out" }, 0.13);
      }

      // Step 3: D drifts gently left & fades out while X glides smoothly to exact dead-center (860 -> 650)
      if (groupD) {
        tl.to(
          groupD,
          { x: -140, opacity: 0, duration: 0.11, ease: "power2.inOut" },
          0.16
        );
      }
      if (groupX) {
        tl.to(
          groupX,
          { x: -210, duration: 0.11, ease: "power2.inOut" },
          0.16
        );
      }

      // Step 4: Smooth, unmistakable GPU zoom-in on the centered X wrapper until it fills the entire viewport
      tl.to(
        gridWrap,
        {
          scale: 36,
          duration: 0.21,
          ease: "power2.in",
          force3D: true,
        },
        0.27
      );

      // Step 5: Reveal pure #ffffff ONLY AFTER the X has expanded to engulf the screen
      tl.to(
        bgWhiteRef.current,
        { opacity: 1, duration: 0.06, ease: "power1.inOut" },
        0.45
      );
      tl.to(
        gridWrap,
        { opacity: 0, duration: 0.03, ease: "none" },
        0.5
      );

      // Step 6: Pixel-accurate full-width scroll so EVERY letter of "WHO WE ARE" + all 7 photos pass smoothly
      const marqueeEl = marqueeRef.current;
      const galleryEl = galleryRef.current;
      tl.set([marqueeEl, galleryEl], { opacity: 1 }, 0.48);
      if (marqueeEl) {
        tl.fromTo(
          marqueeEl,
          { x: () => window.innerWidth * 0.14 },
          {
            x: () => -(marqueeEl.scrollWidth - window.innerWidth * 0.88),
            duration: 0.52,
            ease: "none",
          },
          0.48
        );
      }
      if (galleryEl) {
        tl.fromTo(
          galleryEl,
          { x: () => window.innerWidth * 0.22 },
          {
            x: () => -(galleryEl.scrollWidth - window.innerWidth * 0.88),
            duration: 0.52,
            ease: "none",
          },
          0.48
        );
      }
    }, pin);

    return () => ctx.revert();
  }, []);

  return (
    <div id="to-white" className="relative w-full bg-black">
      {/* Pinned Black -> X Center & Zoom Portal -> White editorial gallery canvas */}
      <div
        ref={pinRef}
        className="relative w-full h-screen min-h-[600px] overflow-hidden bg-black flex items-center justify-center"
      >
        {/* User's flat #ebe8e1 Grid Shaper 13x7 DX mark */}
        <div
          ref={gridWrapRef}
          className="relative z-10 flex items-center justify-center will-change-transform"
        >
          <GridShaperSvg ref={svgRef} />
        </div>

        {/* Seamless creamy-white (#ebe8e1) overlay matching the DX mark fill */}
        <div
          ref={bgWhiteRef}
          className="absolute inset-0 z-[15] bg-[#ebe8e1] opacity-0 pointer-events-none"
          aria-hidden="true"
        />

        {/* Giant solid black horizontal-scrolling WHO WE ARE typography (w-max for exact scrollWidth travel) */}
        <div
          ref={marqueeRef}
          className="absolute inset-y-0 left-0 z-20 flex items-center w-max pointer-events-none opacity-0 whitespace-nowrap will-change-transform"
          aria-hidden="true"
        >
          <span className="font-display-wide text-black text-[clamp(8.5rem,25vw,23rem)] leading-[0.88] tracking-[-0.04em] select-none px-[8vw]">
            WHO WE ARE
          </span>
        </div>

        {/* 7 crisp, straight, solid B&W studio photographs layered OVER the giant letters */}
        <div
          ref={galleryRef}
          className="absolute inset-y-0 left-0 z-30 flex items-center gap-[9vw] px-[10vw] pointer-events-none opacity-0 w-max will-change-transform"
        >
          {TEAM_GALLERY.map((photo, idx) => {
            const offsets = [
              "translate-y-[18vh]",
              "translate-y-[-14vh]",
              "translate-y-[16vh]",
              "translate-y-[-11vh]",
              "translate-y-[21vh]",
              "translate-y-[-14vh]",
              "translate-y-[12vh]",
            ];
            return (
              <figure
                key={`${photo.src}-${idx}`}
                className={`relative shrink-0 w-[min(68vw,340px)] md:w-[clamp(260px,22vw,370px)] aspect-[16/10] rounded-[6px] overflow-hidden shadow-[0_28px_80px_rgba(0,0,0,0.16)] bg-neutral-200 ${offsets[idx % offsets.length]}`}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="w-full h-full object-cover grayscale contrast-[1.08]"
                  loading="lazy"
                />
              </figure>
            );
          })}
        </div>
      </div>

      {/* Creamy-white (#ebe8e1) #who editorial statement section */}
      <section
        id="who"
        className="relative w-full bg-[#ebe8e1] text-black py-24 md:py-32 lg:py-40"
      >
        <div className="f3-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            <div className="lg:col-span-4">
              <h2 className="font-display-wide text-[20px] leading-[28px] text-black/50 tracking-[-0.01em]">
                Who we are
              </h2>
            </div>

            <div className="lg:col-span-8 max-w-[740px] flex flex-col gap-6 text-[20px] md:text-[24px] leading-[1.4] tracking-[-0.02em] text-black">
              <p className="font-medium text-[24px] md:text-[32px] leading-[1.22] tracking-[-0.03em]">
                Big agencies sell you a team. We are the team.
              </p>
              <p className="text-black/80">
                Senior people, small teams, no handoffs. We sit in your
                stand-ups, not your inbox, and hold ourselves to your numbers.
              </p>
              <p className="text-black/80">
                We commit to your product as if it were ours.
              </p>
              <p className="text-black/80">
                The only thing we ask is that you be ready to do the same.
              </p>
              <div className="pt-4">
                <button
                  type="button"
                  onClick={onOpenBooking}
                  className="f3-btn-outline-light"
                >
                  <span>Meet the agency</span>
                  <ArrowRight />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
