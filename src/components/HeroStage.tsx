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
  const logoWrapRef = useRef<HTMLDivElement | null>(null);
  const leftHeadRef = useRef<HTMLDivElement | null>(null);
  const rightHeadRef = useRef<HTMLDivElement | null>(null);
  const bottomMetaRef = useRef<HTMLDivElement | null>(null);
  const heroDimRef = useRef<HTMLDivElement | null>(null);
  const reelWrapRef = useRef<HTMLDivElement | null>(null);
  const reelCardRef = useRef<HTMLDivElement | null>(null);
  const reelImgRef = useRef<HTMLImageElement | null>(null);
  const reelCopyRef = useRef<HTMLDivElement | null>(null);
  const reelChromeRef = useRef<HTMLDivElement | null>(null);
  const reelControlsRef = useRef<HTMLDivElement | null>(null);
  const scrollProgRef = useRef(0);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const stage = stageRef.current;
    const logoWrap = logoWrapRef.current;
    const leftHead = leftHeadRef.current;
    const rightHead = rightHeadRef.current;
    const bottomMeta = bottomMetaRef.current;
    const heroDim = heroDimRef.current;
    const reelCard = reelCardRef.current;
    const reelWrap = reelWrapRef.current;
    const reelImg = reelImgRef.current;
    const reelCopy = reelCopyRef.current;
    const reelChrome = reelChromeRef.current;
    const reelControls = reelControlsRef.current;
    if (!stage || !logoWrap || !reelCard || !reelWrap) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      gsap.set(reelCard, { autoAlpha: 1, yPercent: 0, scale: 1, rotateX: 0, borderRadius: "0px" });
      return;
    }

    const ctx = gsap.context(() => {
      // Full-frame uncropped card: constant scale during rise, then smooth GPU scale zoom to 1.0
      gsap.set(reelCard, {
        autoAlpha: 0,
        yPercent: 108,
        scale: 0.72,
        borderRadius: "20px",
        transformOrigin: "center center",
        force3D: true,
        pointerEvents: "none",
      });
      if (reelImg) gsap.set(reelImg, { scale: 1.0, force3D: true });
      if (reelCopy) gsap.set(reelCopy, { opacity: 0, y: 18, force3D: true });
      if (reelChrome) gsap.set(reelChrome, { opacity: 0, y: -8, force3D: true });
      if (reelControls) gsap.set(reelControls, { opacity: 0, y: 8, force3D: true });

      const tl = gsap.timeline({
        defaults: { ease: "none", force3D: true },
        scrollTrigger: {
          trigger: stage,
          start: "top top",
          end: "bottom bottom",
          // Lenis handles wheel inertia — scrub: true keeps exact 1:1 sub-pixel lock
          scrub: true,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            scrollProgRef.current = self.progress;
            reelCard.style.pointerEvents = self.progress > 0.5 ? "auto" : "none";
          },
        },
      });

      // 1. Bottom meta bar exits first & fast (0.00 -> 0.12)
      if (bottomMeta) {
        tl.to(
          bottomMeta,
          {
            opacity: 0,
            y: 22,
            duration: 0.12,
            ease: "power2.in",
          },
          0.0
        );
      }

      // 2. Split headlines swing outward cleanly (pure GPU transform + opacity)
      if (leftHead) {
        tl.to(
          leftHead,
          {
            x: -48,
            y: -22,
            rotationZ: -7,
            opacity: 0,
            duration: 0.22,
            ease: "power2.inOut",
          },
          0.02
        );
      }
      if (rightHead) {
        tl.to(
          rightHead,
          {
            x: 48,
            y: -22,
            rotationZ: 7,
            opacity: 0,
            duration: 0.22,
            ease: "power2.inOut",
          },
          0.02
        );
      }

      // 3. 3D DX logo vanishes completely before the card arrives (0.03 -> 0.24)
      tl.to(
        logoWrap,
        {
          opacity: 0,
          scale: 0.85,
          yPercent: -6,
          duration: 0.21,
          ease: "power2.inOut",
        },
        0.03
      );

      // 4. Dim GradientWaves into solid black (0.04 -> 0.26); WebGL pauses at 0.30 freeing GPU
      if (heroDim) {
        tl.to(
          heroDim,
          {
            opacity: 1,
            duration: 0.22,
            ease: "power1.inOut",
          },
          0.04
        );
      }

      // 5. Snap card visible (100% opaque — zero ghosting) right below viewport edge
      tl.set(reelCard, { autoAlpha: 1 }, 0.18);

      // 6. Clean straight rise into centered framed window at FIXED scale 0.72 (0.18 -> 0.50)
      tl.to(
        reelCard,
        {
          yPercent: 0,
          duration: 0.32,
          ease: "power2.out",
        },
        0.18
      );

      // Reel headline glides in gently as card arrives at center
      if (reelCopy) {
        tl.to(
          reelCopy,
          {
            opacity: 1,
            y: 0,
            duration: 0.18,
            ease: "power2.out",
          },
          0.36
        );
      }

      // 7. Clean framed breath (0.50 -> 0.58) showing the whole rounded card on pure black

      // 8. Real full-frame cinema zoom to edge-to-edge (0.58 -> 0.86) — zero cropping
      tl.to(
        reelCard,
        {
          scale: 1,
          borderRadius: "0px",
          duration: 0.28,
          ease: "power2.inOut",
        },
        0.58
      );

      // Chrome & controls fade in right as card fills the viewport
      if (reelChrome) {
        tl.to(
          reelChrome,
          {
            opacity: 1,
            y: 0,
            duration: 0.12,
            ease: "power2.out",
          },
          0.78
        );
      }
      if (reelControls) {
        tl.to(
          reelControls,
          {
            opacity: 1,
            y: 0,
            duration: 0.12,
            ease: "power2.out",
          },
          0.78
        );
      }

      // 9. Locked full-bleed hold (0.86 -> 1.00) so zero black gap shows at the top
      tl.to({}, { duration: 0.14 }, 0.86);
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
            pauseScrollRef={scrollProgRef}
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
          {/* Scroll-linked dark scrim to transition cleanly from waves into showreel */}
          <div
            ref={heroDimRef}
            className="absolute inset-0 bg-black pointer-events-none opacity-0 will-change-[opacity]"
            aria-hidden="true"
          />
        </div>

        {/* Hero Typography + 3D Logo Layer — independent layers for true Format-3 scroll depth */}
        <div className="absolute inset-0 flex flex-col justify-between">
          {/* Centerpiece WebGL DX.glb canvas — stays sharp & recedes behind rising card */}
          <div
            ref={logoWrapRef}
            className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none will-change-transform"
          >
            <div
              className="w-full h-full will-change-transform"
              style={{
                opacity: heroRevealed ? 1 : 0,
                transform: heroRevealed ? "translate3d(0, 0, 0)" : "translate3d(0, 26px, 0)",
                transition:
                  "opacity 1900ms cubic-bezier(0.22, 1, 0.36, 1), transform 2100ms cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            >
              <Logo3D
                scrollProgressRef={scrollProgRef}
                revealed={heroRevealed}
                onProgress={onModelProgress}
              />
            </div>
          </div>

          {/* Split H1 Headline — swings outward in 3D perspective & blurs softly on scroll */}
          <div
            className="relative z-20 flex-1 flex flex-col justify-center pt-[var(--nav-h)]"
            style={{ perspective: "1000px" }}
          >
            <div className="f3-container">
              <div className="flex flex-col lg:grid lg:grid-cols-12 items-center justify-between lg:justify-normal min-h-[48vh] lg:min-h-0 lg:-translate-y-[2vh] gap-4">
                <div
                  ref={leftHeadRef}
                  className="lg:col-span-4 text-center lg:text-left will-change-[transform,opacity]"
                >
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
                <div
                  ref={rightHeadRef}
                  className="lg:col-span-4 text-center lg:text-right will-change-[transform,opacity]"
                >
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

          {/* Bottom Meta + Client Marquee wrapper — exits FIRST on scroll */}
          <div ref={bottomMetaRef} className="relative z-20 will-change-[transform,opacity]">
            {/* Bottom Meta Row: Stacked Clutch 5/5 + 2-line statement (left) | Crisp Award Marks (right) */}
            <div className="f3-container pb-7 md:pb-9">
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
              className="f3-reveal f3-container pb-7 md:pb-11"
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
        </div>

        {/* ================================================================
            SCROLL-SCRUBBED SHOWREEL CARD (#v4card)
            Rises from bottom with 3D tilt, flattens & goes full-bleed
            ================================================================ */}
        <div
          ref={reelWrapRef}
          className="absolute inset-0 z-30 flex items-center justify-center pointer-events-none overflow-hidden"
          style={{ perspective: "1000px" }}
        >
          <div
            ref={reelCardRef}
            className="relative w-full h-full overflow-hidden bg-[#0a0a0c] pointer-events-none will-change-transform invisible"
          >
            {/* Ambient animated editorial showreel composition */}
            <img
              ref={reelImgRef}
              src="/images/case-1.jpg"
              alt="Delta X 2026 Showreel Frame"
              className="w-full h-full object-cover opacity-90 will-change-transform"
            />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "linear-gradient(135deg, rgba(124,45,18,0.26) 0%, rgba(0,0,0,0.28) 45%, rgba(0,0,0,0.74) 100%)",
              }}
            />

            {/* Subtle top bar inside reel */}
            <div
              ref={reelChromeRef}
              className="absolute top-6 left-6 right-6 flex items-center justify-between text-[13px] text-white/75 will-change-[transform,opacity]"
            >
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/50 backdrop-blur-md border border-white/12">
                <span className="w-1.5 h-1.5 rounded-full bg-[#f43d06]" />
                Showreel 2026
              </span>
              <span className="hidden sm:inline font-mono text-[12px] text-white/60">
                00:01:48 · 4K
              </span>
            </div>

            {/* Center reel typography */}
            <div
              ref={reelCopyRef}
              className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 pointer-events-none will-change-[transform,opacity]"
            >
              <p className="text-[12px] uppercase tracking-[0.14em] text-white/65 mb-3">
                Global Product & Craft Reel
              </p>
              <h2 className="font-display-wide text-[clamp(1.75rem,4.4vw,4rem)] text-white leading-[1.06] tracking-[-0.04em] max-w-[16ch]">
                Strategy, design & engineering as one team
              </h2>
            </div>

            {/* Bottom controls: Mute/Unmute & Fullscreen */}
            <div
              ref={reelControlsRef}
              className="absolute bottom-6 right-6 flex items-center gap-2.5 will-change-[transform,opacity]"
            >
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
