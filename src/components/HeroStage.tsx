"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CLIENT_LOGOS, HERO_AWARDS } from "@/lib/data";
import { ClientLogoMark, ClutchStars, HeroAwardIcon } from "./Icons";
import { Volume2, VolumeX, Maximize2 } from "lucide-react";

const Logo3D = dynamic(() => import("./Logo3D"), { ssr: false });
const GradientWaves = dynamic(() => import("./GradientWaves"), { ssr: false });

gsap.registerPlugin(ScrollTrigger);

interface HeroStageProps {
  onModelProgress?: (pct: number) => void;
  heroRevealed?: boolean;
  onShardsIntroComplete?: () => void;
}

/**
 * Format-3's signature 2970px scroll-choreographed Hero + Showreel Stage:
 * - Zero React re-renders during scroll (passes scrollProgressRef directly to Three.js)
 * - Synced sequence: AeroShards ribbons finish drawing in -> Logo3D + H1 + Header + bottom bar reveal smoothly
 * - Optimized shard count & DPR for silky 60fps alongside Three.js
 */
export default function HeroStage({
  onModelProgress,
  heroRevealed = false,
  onShardsIntroComplete,
}: HeroStageProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const heroLayerRef = useRef<HTMLDivElement | null>(null);
  const reelWrapRef = useRef<HTMLDivElement | null>(null);
  const reelCardRef = useRef<HTMLDivElement | null>(null);
  const scrollProgRef = useRef(0);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const stage = stageRef.current;
    const heroLayer = heroLayerRef.current;
    const reelCard = reelCardRef.current;
    const reelWrap = reelWrapRef.current;
    if (!stage || !heroLayer || !reelCard || !reelWrap) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stage,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.65,
          onUpdate: (self) => {
            scrollProgRef.current = self.progress;
            // Prevent invisible showreel overlay from swallowing Hero clicks
            reelCard.style.pointerEvents = self.progress > 0.35 ? "auto" : "none";
          },
        },
      });

      // Phase 1 (0 -> 0.4): Fade hero copy & drift 3D logo softly upward
      tl.to(
        heroLayer,
        {
          opacity: 0,
          scale: 0.96,
          y: -48,
          duration: 0.36,
          ease: "power2.inOut",
        },
        0.04
      );

      // Phase 2 (0.12 -> 0.56): Rise rounded #v4card with dramatic 3D perspective tilt
      tl.fromTo(
        reelCard,
        {
          opacity: 0,
          yPercent: 48,
          scale: 0.58,
          rotateX: 26,
          borderRadius: "16px",
        },
        {
          opacity: 1,
          yPercent: 0,
          scale: 0.84,
          rotateX: 8,
          borderRadius: "10px",
          duration: 0.42,
          ease: "power2.out",
        },
        0.12
      );

      // Phase 3 (0.54 -> 0.92): Flatten straight and expand full-bleed edge-to-edge
      tl.to(
        reelCard,
        {
          scale: 1,
          rotateX: 0,
          borderRadius: "0px",
          width: "100vw",
          height: "100vh",
          duration: 0.42,
          ease: "power2.inOut",
        },
        0.54
      );
    }, stage);

    return () => ctx.revert();
  }, []);

  const toggleFullscreen = () => {
    const el = reelCardRef.current;
    if (!el) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => undefined);
    } else {
      el.requestFullscreen?.().catch(() => undefined);
    }
  };

  return (
    <section
      id="stage"
      ref={stageRef}
      className="relative w-full bg-black"
      style={{ height: "clamp(2100px, 260vh, 2970px)" }}
    >
      <div
        id="hero"
        className="sticky top-0 w-full h-screen min-h-[640px] max-h-[1150px] overflow-hidden bg-black select-none"
      >
        {/* Full interactive GradientWaves WebGL2 background matching DX logo crimson/amber palette */}
        <div className="absolute inset-0 z-0">
          <GradientWaves
            horizonColor="#7c2d12"
            waveColor="#fb923c"
            crestColor="#fef3c7"
            backgroundColor="transparent"
            speed={0.2}
            amplitude={3.2}
            relief={1}
            lightAngle={60}
            mouseInteraction
            swellOnClick
            waveScale={0.45}
            waveRatio={0.6}
            swell={40}
            turbulence={12}
            opacity={0.78}
            dpr={1.5}
            style={{ width: "100%", height: "100%" }}
            onIntroComplete={onShardsIntroComplete}
          />
          {/* Subtle bottom vignette so Clutch copy, awards & client marquee stay razor-legible */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(180deg, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0) 24%, rgba(0,0,0,0) 64%, rgba(0,0,0,0.72) 100%)",
            }}
            aria-hidden="true"
          />
        </div>

        {/* Hero Typography + 3D Logo Layer */}
        <div ref={heroLayerRef} className="absolute inset-0 flex flex-col justify-between will-change-transform">
          {/* Centerpiece WebGL DX.glb canvas — slow, silky fade & glide AFTER AeroShards intro */}
          <div
            className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none will-change-transform"
            style={{
              opacity: heroRevealed ? 1 : 0,
              transform: heroRevealed ? "translate3d(0, 0, 0)" : "translate3d(0, 26px, 0)",
              transition:
                "opacity 1900ms cubic-bezier(0.22, 1, 0.36, 1), transform 2100ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            <div className="w-full h-full">
              <Logo3D
                scrollProgressRef={scrollProgRef}
                revealed={heroRevealed}
                onProgress={onModelProgress}
              />
            </div>
          </div>

          {/* Split H1 Headline at ~45% vertically on desktop (lg+) / stacked cleanly on tablet & mobile */}
          <div className="relative z-20 flex-1 flex flex-col justify-center pt-[var(--nav-h)]">
            <div className="f3-container">
              <div className="flex flex-col lg:grid lg:grid-cols-12 items-center justify-between lg:justify-normal min-h-[48vh] lg:min-h-0 lg:-translate-y-[2vh] gap-4">
                <div className="lg:col-span-4 text-center lg:text-left">
                  <h1
                    className="f3-reveal font-display-wide text-white"
                    style={{
                      "--rd": "280ms",
                      fontSize: "clamp(1.85rem, 2.85vw, 3.15rem)",
                      lineHeight: 1.08,
                      letterSpacing: "-0.04em",
                    } as React.CSSProperties}
                  >
                    A different kind
                  </h1>
                </div>
                <div className="hidden lg:block lg:col-span-4" />
                <div className="lg:col-span-4 text-center lg:text-right">
                  <p
                    className="f3-reveal font-display-wide text-white"
                    style={{
                      "--rd": "460ms",
                      fontSize: "clamp(1.85rem, 2.85vw, 3.15rem)",
                      lineHeight: 1.08,
                      letterSpacing: "-0.04em",
                    } as React.CSSProperties}
                    aria-hidden="true"
                  >
                    of digital agency
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Meta Row: Stacked Clutch 5/5 + 2-line statement (left) | Crisp Award Marks (right) */}
          <div className="relative z-20 f3-container pb-7 md:pb-9">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              {/* Left: Stars stacked over "5/5 on Clutch" stacked over crisp 2-line description */}
              <div
                className="f3-reveal max-w-[540px]"
                style={{ "--rd": "720ms" } as React.CSSProperties}
              >
                <div className="flex flex-col items-start gap-2.5 mb-2.5">
                  <ClutchStars />
                  <span className="text-[14px] leading-[1.35] tracking-[-0.24px] text-white font-medium">
                    5/5 on Clutch
                  </span>
                </div>
                <p className="text-[14px] leading-[20px] tracking-[-0.24px] text-white/48">
                  Delta X is an independent digital product agency in London and
                  Banská Bystrica.{" "}
                  <span className="md:block">
                    One senior team designs and builds websites, apps, platforms
                    and AI products.
                  </span>
                </p>
              </div>

              {/* Right: Minimal monochrome white award icons + bare numerals */}
              <div
                className="f3-reveal hidden sm:flex items-center gap-5 lg:gap-6 text-white pb-0.5"
                style={{ "--rd": "900ms" } as React.CSSProperties}
              >
                {HERO_AWARDS.map((aw) => (
                  <div
                    key={aw.name}
                    className="inline-flex items-center gap-2 text-white/95 hover:text-white transition-opacity opacity-90 hover:opacity-100"
                    title={`${aw.name}: ${aw.count}`}
                  >
                    <HeroAwardIcon name={aw.name} />
                    <span className="text-[14px] font-medium leading-none tabular-nums text-white">
                      {aw.count}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Infinite Client Logo Marquee — seamless (no top hairline), crisp white stylized wordmarks */}
          <div
            className="f3-reveal relative z-20 f3-container pb-7 md:pb-11"
            style={{ "--rd": "1120ms" } as React.CSSProperties}
          >
            <div className="f3-marquee-mask overflow-hidden">
              <div className="f3-marquee-track items-center gap-14 md:gap-20">
                {[...CLIENT_LOGOS, ...CLIENT_LOGOS].map((logo, idx) => (
                  <div
                    key={`${logo}-${idx}`}
                    className="inline-flex items-center shrink-0 whitespace-nowrap select-none opacity-92 hover:opacity-100 transition-opacity"
                  >
                    <ClientLogoMark name={logo} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ================================================================
            SCROLL-SCRUBBED SHOWREEL CARD (#v4card)
            Rises from bottom with 3D tilt, flattens & goes full-bleed
            ================================================================ */}
        <div
          ref={reelWrapRef}
          className="absolute inset-0 z-30 flex items-center justify-center pointer-events-none"
          style={{ perspective: "1400px" }}
        >
          <div
            ref={reelCardRef}
            className="relative w-[min(92vw,1220px)] h-[min(70vh,660px)] overflow-hidden bg-[#0a0a0c] border border-white/10 shadow-[0_40px_120px_rgba(0,0,0,0.85)] pointer-events-none will-change-transform opacity-0"
            style={{ transformStyle: "preserve-3d" }}
          >
            {/* Ambient animated editorial showreel composition */}
            <img
              src="/images/case-1.jpg"
              alt="Delta X 2026 Showreel Frame"
              className="w-full h-full object-cover opacity-85 scale-[1.03]"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(135deg, rgba(85,83,226,0.28) 0%, rgba(0,0,0,0.25) 45%, rgba(0,0,0,0.72) 100%)",
              }}
            />

            {/* Subtle top bar inside reel */}
            <div className="absolute top-6 left-6 right-6 flex items-center justify-between text-[13px] text-white/75">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/45 backdrop-blur-md border border-white/12">
                <span className="w-1.5 h-1.5 rounded-full bg-[#f43d06]" />
                Showreel 2026
              </span>
              <span className="hidden sm:inline font-mono text-[12px] text-white/60">
                00:01:48 · 4K
              </span>
            </div>

            {/* Center reel typography */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 pointer-events-none">
              <p className="text-[12px] uppercase tracking-[0.14em] text-white/65 mb-3">
                Global Product & Craft Reel
              </p>
              <h2 className="font-display-wide text-[clamp(1.75rem,4.4vw,4rem)] text-white leading-[1.06] tracking-[-0.04em] max-w-[16ch]">
                Strategy, design & engineering as one team
              </h2>
            </div>

            {/* Bottom controls: Mute/Unmute & Fullscreen */}
            <div className="absolute bottom-6 right-6 flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setMuted((m) => !m)}
                aria-label={muted ? "Unmute showreel" : "Mute showreel"}
                className="w-11 h-11 rounded-full bg-black/60 backdrop-blur-md border border-white/18 flex items-center justify-center text-white hover:bg-white hover:text-black transition-colors cursor-pointer"
              >
                {muted ? <VolumeX size={17} /> : <Volume2 size={17} />}
              </button>
              <button
                type="button"
                onClick={toggleFullscreen}
                aria-label="Toggle fullscreen showreel"
                className="w-11 h-11 rounded-full bg-black/60 backdrop-blur-md border border-white/18 flex items-center justify-center text-white hover:bg-white hover:text-black transition-colors cursor-pointer"
              >
                <Maximize2 size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
