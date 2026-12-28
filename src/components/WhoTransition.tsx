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
        const len = dStroke.getTotalLength?.() || 3200;
        gsap.set(dStroke, { strokeDasharray: len, strokeDashoffset: len, opacity: 1 });
      }
      if (xStroke) {
        const len = xStroke.getTotalLength?.() || 3400;
        gsap.set(xStroke, { strokeDasharray: len, strokeDashoffset: len, opacity: 1 });
      }
      if (dFill) gsap.set(dFill, { opacity: 0 });
      if (xFill) gsap.set(xFill, { opacity: 0 });
      if (groupX) gsap.set(groupX, { svgOrigin: "950 350", x: 0, scale: 1 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: pin,
          start: "top top",
          end: "+=3400",
          pin: true,
          scrub: 0.9,
          anticipatePin: 1,
        },
      });

      // Step 1: Hairline #ebe8e1 strokes of D and X draw smoothly in
      if (dStroke) {
        tl.to(dStroke, { strokeDashoffset: 0, duration: 0.16, ease: "power2.inOut" }, 0);
      }
      if (xStroke) {
        tl.to(xStroke, { strokeDashoffset: 0, duration: 0.18, ease: "power2.inOut" }, 0.02);
      }

      // Step 2: Solid #ebe8e1 fills flood in cleanly
      if (dFill && xFill) {
        tl.to([dFill, xFill], { opacity: 1, duration: 0.1, ease: "power2.out" }, 0.14);
      }
      if (dStroke && xStroke) {
        tl.to([dStroke, xStroke], { opacity: 0, duration: 0.08, ease: "power1.out" }, 0.18);
      }

      // Step 3: D drifts gently left & fades away while X glides smoothly to exact dead-center (950 -> 650)
      if (groupD) {
        tl.to(
          groupD,
          { x: -130, opacity: 0, duration: 0.14, ease: "power2.inOut" },
          0.22
        );
      }
      if (groupX) {
        tl.to(
          groupX,
          { x: -300, duration: 0.16, ease: "power3.inOut" },
          0.22
        );

        // Step 4: Centered X zooms seamlessly into the viewer to fill the whole screen
        tl.to(
          groupX,
          { scale: 34, duration: 0.22, ease: "power3.in" },
          0.35
        );
      }

      // Step 5: Seamless cream -> pure #ffffff reveal as X engulfs the screen
      tl.to(
        bgWhiteRef.current,
        { opacity: 1, duration: 0.12, ease: "power2.inOut" },
        0.48
      );
      tl.to(
        gridWrap,
        { opacity: 0, duration: 0.06, ease: "none" },
        0.56
      );

      // Step 6: Giant "WHO WE ARE" horizontal scroll + 7 floating B&W photos
      tl.fromTo(
        marqueeRef.current,
        { opacity: 0, xPercent: 18 },
        { opacity: 1, xPercent: -42, duration: 0.5, ease: "none" },
        0.5
      );
      tl.fromTo(
        galleryRef.current,
        { opacity: 0, xPercent: 52 },
        { opacity: 1, xPercent: -108, duration: 0.52, ease: "none" },
        0.51
      );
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

        {/* Cross-fade pure white overlay */}
        <div
          ref={bgWhiteRef}
          className="absolute inset-0 z-[15] bg-white opacity-0 pointer-events-none"
          aria-hidden="true"
        />

        {/* Giant black horizontal-scrolling WHO WE ARE typography */}
        <div
          ref={marqueeRef}
          className="absolute inset-0 z-20 flex items-center pointer-events-none opacity-0 whitespace-nowrap"
          aria-hidden="true"
        >
          <span className="font-display-wide text-black text-[clamp(7rem,22vw,20rem)] leading-none tracking-[-0.05em] select-none px-[12vw]">
            WHO WE ARE
          </span>
        </div>

        {/* 7 floating B&W documentary studio photographs */}
        <div
          ref={galleryRef}
          className="absolute inset-0 z-30 flex items-center gap-[8vw] px-[10vw] pointer-events-none opacity-0 w-max"
        >
          {TEAM_GALLERY.map((photo, idx) => {
            const offsets = [
              "translate-y-[-14vh] rotate-[-1.2deg]",
              "translate-y-[18vh] rotate-[1.4deg]",
              "translate-y-[-8vh] rotate-[0.8deg]",
              "translate-y-[12vh] rotate-[-1.5deg]",
              "translate-y-[-16vh] rotate-[1.2deg]",
              "translate-y-[14vh] rotate-[-0.8deg]",
              "translate-y-[-6vh] rotate-[1.1deg]",
            ];
            return (
              <figure
                key={`${photo.src}-${idx}`}
                className={`relative shrink-0 w-[min(74vw,480px)] md:w-[clamp(360px,36vw,560px)] aspect-[16/9.3] rounded-[4px] overflow-hidden shadow-[0_24px_70px_rgba(0,0,0,0.22)] bg-[#141414] ${offsets[idx % offsets.length]}`}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="w-full h-full object-cover grayscale contrast-110"
                  loading="lazy"
                />
                <figcaption className="absolute bottom-3 left-3 px-2.5 py-1 rounded-[2px] bg-black/65 text-white text-[11px] tracking-[0.02em]">
                  {photo.caption}
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>

      {/* Pure white #who editorial statement section */}
      <section
        id="who"
        className="relative w-full bg-white text-black py-24 md:py-32 lg:py-40"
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
