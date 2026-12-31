"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  ChevronRight,
  Maximize2,
} from "lucide-react";
import { BRAND, CaseStudy } from "@/lib/data";
import { ServicePageData } from "@/lib/servicePages";
import Header from "./Header";
import Insights from "./Insights";
import ContactCTA from "./ContactCTA";
import Footer from "./Footer";
import { BookingModal, CaseStudyModal } from "./Overlays";
import ServiceHeroParticles from "./ServiceHeroParticles";

gsap.registerPlugin(ScrollTrigger);

function PartnerLogo({ kind }: { kind: "strapi" | "sanity" }) {
  if (kind === "strapi") {
    return (
      <div className="flex items-center gap-3 text-white">
        <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path d="M16 4H28V16H16V4Z" fill="#5553e2" />
          <path d="M4 16H16V28L4 16Z" fill="#5553e2" fillOpacity="0.6" />
          <path d="M16 16H28L16 28V16Z" fill="#5553e2" fillOpacity="0.82" />
        </svg>
        <span className="font-display-wide text-[22px] tracking-[-0.03em]">strapi</span>
      </div>
    );
  }
  return (
    <div className="flex items-center gap-3 text-white">
      <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <rect x="4" y="4" width="24" height="24" rx="5" fill="#f43d06" />
        <path
          d="M21 11.8C20.2 10.6 18.4 9.8 16 9.8C13.3 9.8 11.2 11.1 11.2 13.1C11.2 14.9 12.7 15.8 15.7 16.4L17.4 16.8C18.9 17.1 19.6 17.7 19.6 18.6C19.6 19.7 18.3 20.4 16.3 20.4C14.1 20.4 12.6 19.6 11.8 18.3L9.6 19.9C10.8 21.8 13.1 22.9 16.2 22.9C19.6 22.9 22.2 21.3 22.2 18.6C22.2 16.6 20.7 15.4 17.5 14.7L15.8 14.4C14.3 14.1 13.8 13.6 13.8 12.8C13.8 11.9 14.8 11.3 16.1 11.3C17.5 11.3 18.5 11.9 19.1 12.8L21 11.8Z"
          fill="white"
        />
      </svg>
      <span className="font-display-wide text-[22px] tracking-[-0.03em]">SANITY</span>
    </div>
  );
}

interface ServicePageTemplateProps {
  data: ServicePageData;
}

export default function ServicePageTemplate({ data }: ServicePageTemplateProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const reelRef = useRef<HTMLDivElement | null>(null);
  const cursorRef = useRef<HTMLDivElement | null>(null);

  const [bookingOpen, setBookingOpen] = useState(false);
  const [activeCase, setActiveCase] = useState<CaseStudy | null>(null);
  const [activeOwnIdx, setActiveOwnIdx] = useState(0);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [cursorActive, setCursorActive] = useState(false);

  // Ensure service page always opens cleanly at top & does not inherit loader pause class
  useEffect(() => {
    document.body.classList.remove("f3-loading", "f3-await-hero");
    document.body.classList.add("f3-intro-off");
    window.scrollTo(0, 0);
    return () => {
      document.body.classList.remove("f3-intro-off");
    };
  }, [data.slug]);

  // Smooth Lenis scroll synced cleanly to ScrollTrigger
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(1000, 16);

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, []);

  // All page scroll choreography (GPU-only transforms & opacity, scrub: true with Lenis)
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      // Hero crisp staggered entrance
      gsap.from(".sp-hero-anim", {
        y: 30,
        opacity: 0,
        duration: 0.9,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
      });

      // General section reveal groups
      gsap.utils.toArray<HTMLElement>(".sp-reveal-group").forEach((group) => {
        const items = group.querySelectorAll(".sp-reveal-item");
        if (!items.length) return;
        gsap.from(items, {
          y: 28,
          opacity: 0,
          duration: 0.85,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: group,
            start: "top 82%",
            once: true,
          },
        });
      });

      // Showcase reel subtle scrub parallax
      const reelImg = root.querySelector(".sp-reel-img");
      if (reelImg) {
        gsap.fromTo(
          reelImg,
          { yPercent: -6, scale: 1.06 },
          {
            yPercent: 6,
            scale: 1.0,
            ease: "none",
            scrollTrigger: {
              trigger: ".sp-reel-wrap",
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }

      // 4-phase timeline bars grow smoothly into place
      gsap.utils.toArray<HTMLElement>(".sp-phase-bar").forEach((bar, i) => {
        gsap.fromTo(
          bar,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.95,
            delay: i * 0.12,
            ease: "power3.out",
            transformOrigin: "left center",
            scrollTrigger: {
              trigger: ".sp-phases",
              start: "top 78%",
              once: true,
            },
          }
        );
      });

      // Sticky case studies stacking depth (desktop lg+)
      const rows = gsap.utils.toArray<HTMLElement>(".sp-wv-row");
      rows.forEach((row) => {
        const media = row.querySelector(".sp-wv-media");
        const img = row.querySelector(".sp-wv-img");
        const texts = row.querySelectorAll(".sp-wv-text");
        if (media) {
          gsap.fromTo(
            media,
            { clipPath: "inset(6% 0% 0% 0% round 6px)", opacity: 0.85 },
            {
              clipPath: "inset(0% 0% 0% 0% round 6px)",
              opacity: 1,
              duration: 0.95,
              ease: "power3.out",
              scrollTrigger: { trigger: row, start: "top 82%", once: true },
            }
          );
        }
        if (img) {
          gsap.fromTo(
            img,
            { yPercent: -4 },
            {
              yPercent: 4,
              ease: "none",
              scrollTrigger: {
                trigger: row,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        }
        if (texts.length) {
          gsap.from(texts, {
            y: 22,
            opacity: 0,
            duration: 0.8,
            stagger: 0.07,
            ease: "power3.out",
            scrollTrigger: { trigger: row, start: "top 80%", once: true },
          });
        }
      });

      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        rows.forEach((row, idx) => {
          const nextRow = rows[idx + 1];
          const inner = row.querySelector(".sp-wv-inner");
          if (!nextRow || !inner) return;
          gsap.fromTo(
            inner,
            { scale: 1, opacity: 1, y: 0 },
            {
              scale: 0.93,
              opacity: 0.28,
              y: -22,
              ease: "none",
              force3D: true,
              scrollTrigger: {
                trigger: nextRow,
                start: "top 95%",
                end: "top 8%",
                scrub: true,
                invalidateOnRefresh: true,
              },
            }
          );
        });
      });

      // Subtle slow spin on the radial metrics ring
      const ring = root.querySelector(".sp-metrics-ring");
      if (ring) {
        gsap.to(ring, {
          rotation: 360,
          duration: 90,
          repeat: -1,
          ease: "none",
        });
      }
    }, root);

    return () => ctx.revert();
  }, [data.slug]);

  const handleCaseSelectById = (id?: string) => {
    const found =
      data.caseStudies.find((c) => c.id === id) ?? data.caseStudies[0];
    if (found) setActiveCase(found);
  };

  const toggleReelFullscreen = () => {
    const el = reelRef.current;
    if (!el) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => undefined);
    } else {
      el.requestFullscreen?.().catch(() => undefined);
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!cursorRef.current || e.pointerType !== "mouse") return;
    cursorRef.current.style.transform = `translate3d(${e.clientX + 16}px, ${e.clientY - 12}px, 0)`;
  };

  const activeOwn = data.ownership[activeOwnIdx] ?? data.ownership[0];

  return (
    <div ref={rootRef} className="relative w-full min-h-screen bg-black text-white">
      <Header
        onOpenBooking={() => setBookingOpen(true)}
        onSelectCase={(id) => handleCaseSelectById(id)}
      />

      {/* Custom purple View -> hover cursor badge on case studies */}
      <div
        ref={cursorRef}
        className="hidden lg:flex fixed top-0 left-0 items-center justify-center px-3 h-7 rounded-[4px] bg-[#5553e2] text-white text-[12px] font-medium tracking-[-0.01em] pointer-events-none transition-opacity duration-200"
        style={{ zIndex: "var(--z-cursor)", opacity: cursorActive ? 1 : 0 }}
        aria-hidden="true"
      >
        View →
      </div>

      <main className="relative w-full bg-black">
        {/* ============================================================
            1. SERVICE HERO (.pd-hero) — Luminous 3D particle sculpture + inline stats band
            ============================================================ */}
        <section className="relative min-h-[100svh] flex flex-col justify-between bg-black overflow-hidden">
          {/* Interactive luminous 3D particle sculpture + ambient drifting starfield */}
          <div className="relative flex-1 flex flex-col justify-end min-h-[calc(100svh-148px)] pt-[var(--nav-h)]">
            <div className="absolute inset-0 z-0">
              <ServiceHeroParticles slug={data.slug} />
              {/* Subtle vignette so left headline stays crisp & readable */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(50% 60% at 14% 72%, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0) 75%), linear-gradient(180deg, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0) 20%, rgba(0,0,0,0) 82%, rgba(0,0,0,0.55) 100%)",
                }}
                aria-hidden="true"
              />
            </div>

            <div className="relative z-10 w-full max-w-[1920px] mx-auto px-5 sm:px-7 lg:px-10 xl:px-14 pb-12 md:pb-16">
              {/* Breadcrumb */}
              <nav
                aria-label="Breadcrumb"
                className="sp-hero-anim flex flex-wrap items-center gap-1.5 text-[13px] text-white/50 mb-4 md:mb-5"
              >
                <Link href="/#services" className="hover:text-white transition-colors">
                  Services
                </Link>
                <ChevronRight size={12} className="text-white/35" />
                <span>What we create</span>
                <ChevronRight size={12} className="text-white/35" />
                <span className="text-white/90">{data.breadcrumb}</span>
              </nav>

              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
                <div className="flex flex-col gap-5 max-w-[540px]">
                  <h1 className="sp-hero-anim font-display-wide text-white text-[clamp(2.5rem,4.3vw,4.1rem)] leading-[1.02] tracking-[-0.04em]">
                    {data.title}
                  </h1>
                  <p className="sp-hero-anim text-[16px] md:text-[18px] leading-[1.5] tracking-[-0.015em] text-white/60">
                    {data.tagline} {data.lede}
                  </p>
                </div>

                <div className="sp-hero-anim flex flex-wrap items-center gap-3 shrink-0">
                  <a href="#sp-work" className="f3-btn-solid h-[52px] px-7 text-[15px]">
                    <span>{data.primaryCta}</span>
                    <ArrowRight size={16} />
                  </a>
                  {data.secondaryCta && (
                    <a
                      href="#pd-faq"
                      className="f3-btn-outline h-[52px] px-7 text-[15px] border-white/25"
                    >
                      <span>{data.secondaryCta}</span>
                      <ArrowRight size={15} />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom "In numbers" charcoal band matching Format-3 inline stat layout */}
          <div className="relative z-10 bg-[#0b0b0c] border-t border-white/[0.06]">
            <div className="w-full max-w-[1920px] mx-auto px-5 sm:px-7 lg:px-10 xl:px-14 py-7 md:py-9">
              <span className="sp-hero-anim block text-[13px] text-white/45 mb-5 md:mb-6">
                In numbers
              </span>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-5">
                {data.heroStats.map((st) => (
                  <div
                    key={st.label}
                    className="sp-hero-anim flex items-baseline gap-3 md:gap-4"
                  >
                    <span className="text-[28px] md:text-[34px] leading-none tracking-[-0.03em] text-white font-normal tabular-nums shrink-0">
                      {st.value}
                    </span>
                    <span className="text-[13px] md:text-[14px] text-white/50 leading-snug">
                      {st.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            2. NARRATIVE OVERVIEW (.lc)
            ============================================================ */}
        <section className="sp-reveal-group relative w-full bg-black py-24 md:py-32 lg:py-36">
          <div className="w-full max-w-[1920px] mx-auto px-5 sm:px-7 lg:px-10 xl:px-14">
            <h2 className="sp-reveal-item font-display-wide text-white text-[clamp(2rem,4.6vw,4.2rem)] leading-[1.06] tracking-[-0.04em] max-w-[16ch] mb-12 md:mb-16">
              {data.overviewTitle}
            </h2>

            <hr className="border-0 border-t border-white/10 mb-12 md:mb-16" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              <p className="sp-reveal-item lg:col-span-5 text-[18px] md:text-[21px] leading-[1.45] tracking-[-0.02em] text-white font-normal">
                {data.overviewLead}
              </p>
              <div className="sp-reveal-item lg:col-span-6 lg:col-start-7 flex flex-col gap-6">
                {data.overviewParagraphs.map((p, i) => (
                  <p
                    key={i}
                    className="text-[15px] md:text-[17px] leading-[1.6] tracking-[-0.015em] text-white/60"
                  >
                    {p}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            3. FULL-WIDTH SHOWCASE REEL BAND (.ow-reel)
            ============================================================ */}
        <section className="sp-reel-wrap relative w-full bg-black pb-20 md:pb-28">
          <div className="w-full max-w-[1920px] mx-auto px-5 sm:px-7 lg:px-10 xl:px-14">
            <div
              ref={reelRef}
              className="group relative w-full aspect-[16/9] lg:aspect-[16/7.6] rounded-[8px] overflow-hidden bg-[#0d0d0d] border border-white/8"
            >
              <img
                src={data.reelImage}
                alt={`${data.title} showcase reel`}
                className="sp-reel-img w-full h-[112%] -mt-[4%] object-cover will-change-transform"
              />
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(0,0,0,0.22) 0%, rgba(0,0,0,0.1) 45%, rgba(0,0,0,0.68) 100%)",
                }}
              />
              <div className="absolute top-6 left-6 right-6 flex items-center justify-between gap-4">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/55 backdrop-blur-md border border-white/12 text-[12px] text-white/90">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#f43d06]" />
                  {data.reelCaption}
                </span>
                <span className="hidden sm:inline font-mono text-[12px] text-white/65">
                  {data.reelMeta}
                </span>
              </div>
              <button
                type="button"
                onClick={toggleReelFullscreen}
                aria-label="Open showcase fullscreen"
                className="absolute bottom-6 right-6 inline-flex items-center gap-2 px-4 h-11 rounded-full bg-black/60 backdrop-blur-md border border-white/18 text-[13px] text-white hover:bg-white hover:text-black transition-colors cursor-pointer"
              >
                <Maximize2 size={14} />
                <span>Full screen</span>
              </button>
            </div>
          </div>
        </section>

        {/* ============================================================
            4. TECHNOLOGY PARTNERS (.tp-sec — Websites page only)
            ============================================================ */}
        {data.partners && data.partners.length > 0 && (
          <section className="sp-reveal-group relative w-full bg-[#0d0d0d] border-y border-white/8 py-20 md:py-24">
            <div className="w-full max-w-[1920px] mx-auto px-5 sm:px-7 lg:px-10 xl:px-14">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                <div className="sp-reveal-item lg:col-span-5">
                  <h2 className="font-display-wide text-[28px] md:text-[34px] leading-[1.1] tracking-[-0.035em] text-white">
                    Technology partners
                  </h2>
                  <p className="mt-4 text-[15px] md:text-[16px] leading-[1.52] text-white/55 max-w-[40ch]">
                    Official partners of Strapi and Sanity, the two headless CMSs
                    we build on most.
                  </p>
                </div>
                <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {data.partners.map((partner) => (
                    <div
                      key={partner.name}
                      className="sp-reveal-item rounded-[6px] bg-black/70 border border-white/10 hover:border-white/22 transition-colors p-8 flex flex-col justify-between gap-8"
                    >
                      <PartnerLogo kind={partner.kind} />
                      <div>
                        <h3 className="text-[17px] font-medium text-white">
                          {partner.name}
                        </h3>
                        <p className="text-[14px] leading-[1.5] text-white/50 mt-1.5">
                          {partner.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ============================================================
            5. SIX DISCIPLINES (.ma-cover)
            ============================================================ */}
        <section className="sp-reveal-group relative w-full bg-black py-24 md:py-32 lg:py-36">
          <div className="w-full max-w-[1920px] mx-auto px-5 sm:px-7 lg:px-10 xl:px-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-16 md:mb-20">
              <h2 className="sp-reveal-item lg:col-span-6 font-display-wide text-[clamp(2rem,3.8vw,3.4rem)] leading-[1.08] tracking-[-0.04em] text-white">
                {data.coverTitle}
              </h2>
              <p className="sp-reveal-item lg:col-span-5 lg:col-start-8 text-[16px] md:text-[18px] leading-[1.55] text-white/55 self-end">
                {data.coverIntro}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 border-t border-l border-white/10">
              {data.disciplines.map((d) => (
                <article
                  key={d.num}
                  className="sp-reveal-item group border-r border-b border-white/10 p-8 md:p-10 min-h-[280px] flex flex-col justify-between gap-10 bg-black hover:bg-[#0d0d0d] transition-colors duration-300"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[13px] tracking-[0.04em] text-[#5553e2]">
                      {d.num}
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-white/15 group-hover:bg-[#5553e2] transition-colors" />
                  </div>
                  <div className="flex flex-col gap-3">
                    <h3 className="text-[24px] md:text-[26px] leading-[1.18] tracking-[-0.03em] font-medium text-white">
                      {d.title}
                    </h3>
                    <p className="text-[15px] text-white/85 font-medium">
                      {d.question}
                    </p>
                    <p className="text-[14px] md:text-[15px] leading-[1.55] text-white/50">
                      {d.body}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================
            6. HOW IT RUNS — 4-PHASE TIMELINE (.ma-run)
            ============================================================ */}
        <section className="sp-phases sp-reveal-group relative w-full bg-[#070707] border-y border-white/8 py-24 md:py-32 lg:py-36">
          <div className="w-full max-w-[1920px] mx-auto px-5 sm:px-7 lg:px-10 xl:px-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-16">
              <div className="sp-reveal-item lg:col-span-5">
                <h2 className="font-display-wide text-[clamp(2rem,3.6vw,3.2rem)] leading-[1.08] tracking-[-0.04em] text-white">
                  {data.runTitle}
                </h2>
              </div>
              <div className="sp-reveal-item lg:col-span-6 lg:col-start-7 flex flex-col gap-3 self-end">
                <p className="text-[16px] md:text-[18px] leading-[1.52] text-white/60">
                  {data.runIntro}
                </p>
                <span className="text-[12px] uppercase tracking-[0.08em] text-white/35">
                  Indicative phases · Kickoff to launch
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
              {data.phases.map((ph, idx) => (
                <div
                  key={ph.title}
                  className="sp-reveal-item rounded-[6px] bg-black border border-white/10 p-7 md:p-8 flex flex-col justify-between gap-10"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[12px] text-white/45 mb-5">
                      <span className="uppercase tracking-[0.06em]">{ph.phase}</span>
                      <span className="font-mono text-white/75">{ph.duration}</span>
                    </div>

                    {/* Animated timeline progress bar */}
                    <div className="w-full h-[3px] bg-white/10 rounded-full overflow-hidden mb-6">
                      <div
                        className="sp-phase-bar h-full rounded-full"
                        style={{
                          width: `${62 + idx * 12}%`,
                          backgroundColor: idx === 3 ? "#a4e253" : "#5553e2",
                        }}
                      />
                    </div>

                    <h3 className="text-[24px] leading-[1.15] tracking-[-0.03em] font-medium text-white mb-3">
                      {ph.title}
                    </h3>
                    <p className="text-[14px] md:text-[15px] leading-[1.52] text-white/55">
                      {ph.summary}
                    </p>
                  </div>

                  <div className="pt-5 border-t border-white/10 flex flex-col gap-2">
                    <span className="text-[11px] uppercase tracking-[0.06em] text-white/40">
                      You leave with
                    </span>
                    <span className="text-[14px] text-white/90 font-medium">
                      {ph.leaveWith}
                    </span>
                    {ph.milestone && (
                      <span className="mt-2 inline-flex w-fit items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.06] border border-white/10 text-[11px] text-white/70">
                        <span
                          className="w-1.5 h-1.5 rounded-full"
                          style={{ backgroundColor: idx === 3 ? "#a4e253" : "#5553e2" }}
                        />
                        {ph.milestone}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================
            7. WHAT YOU OWN AT THE END (.ma-own) — Master-Detail Interactive
            ============================================================ */}
        <section className="sp-reveal-group relative w-full bg-black py-24 md:py-32 lg:py-36">
          <div className="w-full max-w-[1920px] mx-auto px-5 sm:px-7 lg:px-10 xl:px-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-14 md:mb-20">
              <div className="sp-reveal-item lg:col-span-6">
                <h2 className="font-display-wide text-[clamp(2rem,3.8vw,3.4rem)] leading-[1.08] tracking-[-0.04em] text-white">
                  {data.ownTitle}
                </h2>
              </div>
              <div className="sp-reveal-item lg:col-span-5 lg:col-start-8 flex flex-col items-start gap-6">
                <p className="text-[15px] md:text-[17px] leading-[1.55] text-white/55">
                  {data.ownIntro}
                </p>
                <button
                  type="button"
                  onClick={() => setBookingOpen(true)}
                  className="f3-btn-solid h-12 px-6 text-[15px]"
                >
                  <span>Book a call</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
              {/* Left clickable/hoverable deliverables list */}
              <ul className="lg:col-span-6 flex flex-col">
                {data.ownership.map((item, idx) => {
                  const isActive = idx === activeOwnIdx;
                  return (
                    <li
                      key={item.num}
                      className={idx > 0 ? "pt-7 mt-7 border-t border-white/10" : ""}
                    >
                      <button
                        type="button"
                        aria-pressed={isActive}
                        onMouseEnter={() => setActiveOwnIdx(idx)}
                        onClick={() => setActiveOwnIdx(idx)}
                        className="w-full flex items-center gap-5 md:gap-8 text-left cursor-pointer group"
                      >
                        <span
                          className="shrink-0 w-12 md:w-16 font-mono text-[14px] transition-colors duration-200"
                          style={{
                            color: isActive ? "#5553e2" : "rgba(255,255,255,0.28)",
                          }}
                        >
                          {item.num}
                        </span>
                        <span
                          className={`flex-1 text-[22px] sm:text-[26px] md:text-[30px] leading-[1.15] tracking-[-0.03em] transition-colors duration-200 ${
                            isActive
                              ? "text-white font-medium"
                              : "text-white/40 group-hover:text-white/75 font-normal"
                          }`}
                        >
                          {item.title}
                        </span>
                        <span
                          className={`hidden sm:inline shrink-0 text-[12px] md:text-[13px] transition-colors duration-200 ${
                            isActive ? "text-white" : "text-white/40"
                          }`}
                        >
                          {item.badge}
                        </span>
                      </button>

                      {/* Mobile inline description */}
                      {isActive && (
                        <p className="lg:hidden mt-3 pl-17 text-[14px] leading-[1.5] text-white/60">
                          {item.description}
                        </p>
                      )}
                    </li>
                  );
                })}
              </ul>

              {/* Right sticky visual preview card matching Format-3 aspect-[528/548] */}
              <div className="hidden lg:block lg:col-span-5 lg:col-start-8 lg:sticky lg:top-28">
                <div className="relative w-full aspect-[528/548] rounded-[6px] overflow-hidden bg-[#0d0d0d] p-10 flex flex-col justify-between">
                  {data.ownership.map((item, idx) => (
                    <img
                      key={item.num}
                      src={item.image}
                      alt={item.title}
                      className="absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                      style={{
                        opacity: idx === activeOwnIdx ? 1 : 0,
                        transform: idx === activeOwnIdx ? "scale(1)" : "scale(1.04)",
                      }}
                    />
                  ))}
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0.18) 40%, rgba(0,0,0,0.88) 100%)",
                    }}
                  />

                  <div className="relative z-10 flex items-center justify-between gap-4">
                    <span className="px-3.5 py-1.5 rounded-[4px] bg-black/65 backdrop-blur-md border border-white/12 text-[12px] font-medium text-white">
                      {activeOwn.badge}
                    </span>
                    <span className="font-mono text-[13px] text-white/75 tabular-nums">
                      {activeOwn.num} / 06
                    </span>
                  </div>

                  <div className="relative z-10 flex flex-col gap-3">
                    <h3 className="font-display-wide text-[30px] leading-[1.1] tracking-[-0.03em] text-white">
                      {activeOwn.title}
                    </h3>
                    <p className="text-[15px] leading-[1.52] text-white/75 max-w-[36ch]">
                      {activeOwn.description}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            8. STICKY STATEMENT COVER (.as-st--cover)
            ============================================================ */}
        <section className="relative w-full h-[145vh] bg-black">
          <div className="sticky top-0 h-screen flex flex-col items-center justify-center text-center px-6 gap-10">
            <h2 className="font-display-wide text-white text-[clamp(2.2rem,5.2vw,4.8rem)] leading-[1.05] tracking-[-0.04em] max-w-[16ch]">
              {data.statement}
            </h2>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setBookingOpen(true)}
                className="f3-btn-solid h-12 px-6 text-[15px]"
              >
                <span>Start a project</span>
                <ArrowRight size={16} />
              </button>
              <Link href="/#work-v" className="f3-btn-outline h-12 px-6 text-[15px]">
                <span>See all our work</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </section>

        {/* ============================================================
            9. SERVICE-SPECIFIC STACKED CASE STUDIES
            ============================================================ */}
        <section
          id="sp-work"
          className="relative z-10 w-full bg-black py-12 md:py-20"
          onPointerMove={handlePointerMove}
        >
          <div className="w-full max-w-[1920px] mx-auto px-5 sm:px-7 lg:pl-10 lg:pr-6 xl:pl-12 xl:pr-8">
            <div className="flex flex-col gap-20 md:gap-28 lg:gap-16">
              {data.caseStudies.map((cs, idx) => (
                <article
                  key={cs.id}
                  className="sp-wv-row relative bg-black lg:sticky lg:top-0 lg:min-h-screen lg:flex lg:items-center lg:py-6"
                  style={{ zIndex: 10 + idx }}
                >
                  <div className="sp-wv-inner w-full grid grid-cols-1 lg:grid-cols-[minmax(250px,24%)_1fr] gap-8 lg:gap-8 xl:gap-10 items-stretch origin-top will-change-transform">
                    {/* Left Info Column */}
                    <div className="flex flex-col justify-between gap-10 lg:pt-14 lg:pb-6 lg:pr-4">
                      <div className="flex flex-col gap-5">
                        <span className="sp-wv-text text-[17px] md:text-[18px] leading-[1.3] tracking-[-0.02em] text-white/75">
                          {cs.client}
                        </span>
                        <h3 className="sp-wv-text text-[28px] md:text-[32px] leading-[1.15] tracking-[-0.03em] font-semibold text-white max-w-[15ch]">
                          <button
                            type="button"
                            onClick={() => setActiveCase(cs)}
                            className="text-left hover:text-white/85 transition-colors cursor-pointer"
                          >
                            {cs.headline}
                          </button>
                        </h3>
                        <p className="sp-wv-text text-[14px] md:text-[15px] leading-[1.52] tracking-[-0.015em] text-white/50 max-w-[26ch]">
                          {cs.description}
                        </p>
                      </div>

                      <div className="sp-wv-text grid grid-cols-2 lg:grid-cols-1">
                        {cs.stats.map((st, sIdx) => (
                          <div
                            key={st.label}
                            className={
                              sIdx > 0
                                ? "lg:pt-6 lg:mt-6 lg:border-t lg:border-white/12 pl-4 lg:pl-0 border-l border-white/12 lg:border-l-0"
                                : ""
                            }
                          >
                            <div className="text-[30px] md:text-[34px] leading-[1.1] tracking-[-0.03em] text-white font-normal tabular-nums">
                              {st.value}
                            </div>
                            <p className="text-[13px] leading-[1.4] text-white/50 mt-2 max-w-[24ch]">
                              {st.label}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Right Media Column */}
                    <div className="w-full">
                      <button
                        type="button"
                        onClick={() => setActiveCase(cs)}
                        onMouseEnter={() => setCursorActive(true)}
                        onMouseLeave={() => setCursorActive(false)}
                        className="sp-wv-media group relative block w-full aspect-[4/3] lg:aspect-auto lg:h-[calc(100vh-48px)] lg:min-h-[600px] lg:max-h-[940px] rounded-[6px] overflow-hidden bg-[#0d0d0d] cursor-pointer text-left"
                        aria-label={`View ${cs.client} case study`}
                      >
                        <img
                          src={cs.image}
                          alt={`${cs.client} — ${cs.headline}`}
                          className="sp-wv-img w-full h-[112%] -mt-[6%] object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                          loading="lazy"
                        />
                        <div
                          className="absolute inset-0 pointer-events-none"
                          style={{
                            background:
                              "linear-gradient(180deg, rgba(0,0,0,0.42) 0%, rgba(0,0,0,0) 24%, rgba(0,0,0,0) 70%, rgba(0,0,0,0.52) 100%)",
                          }}
                        />
                        <span className="absolute top-6 left-6 md:top-7 md:left-7 font-display-wide uppercase text-[17px] md:text-[21px] font-semibold tracking-[0.03em] text-white drop-shadow">
                          {cs.client}
                        </span>
                        <span className="absolute top-6 right-6 md:top-7 md:right-7 px-3.5 py-2 rounded-[3px] bg-[#f43d06] text-white text-[13px] font-medium leading-none tracking-[-0.01em]">
                          {cs.industry}
                        </span>
                        <div className="absolute bottom-6 right-6 md:bottom-7 md:right-7 flex flex-wrap justify-end gap-2">
                          {cs.tags.map((tag) => (
                            <span
                              key={tag}
                              className="px-3.5 py-2 rounded-[4px] bg-black/82 border border-white/10 text-white text-[12px] md:text-[13px] font-medium leading-none tracking-[-0.01em]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================
            10. RESULTS WE CAN POINT TO (.pd-metrics)
            ============================================================ */}
        <section className="sp-reveal-group relative w-full bg-black py-28 md:py-36 overflow-hidden">
          <div className="w-full max-w-[1920px] mx-auto px-5 sm:px-7 lg:px-10 xl:px-14">
            <div className="relative flex items-center justify-center min-h-[260px] md:min-h-[340px] mb-14 md:mb-20">
              {/* Subtle rotating concentric wireframe SVG ring */}
              <svg
                viewBox="0 0 360 360"
                fill="none"
                className="sp-metrics-ring absolute w-[290px] md:w-[380px] h-[290px] md:h-[380px] pointer-events-none opacity-35"
                aria-hidden="true"
              >
                <circle cx="180" cy="180" r="172" stroke="rgba(255,255,255,0.22)" strokeWidth="1" strokeDasharray="3 8" />
                <circle cx="180" cy="180" r="128" stroke="rgba(85,83,226,0.45)" strokeWidth="1" strokeDasharray="2 6" />
                <circle cx="180" cy="180" r="84" stroke="rgba(255,255,255,0.16)" strokeWidth="1" />
                <line x1="180" y1="8" x2="180" y2="352" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
                <line x1="8" y1="180" x2="352" y2="180" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
              </svg>
              <h2 className="sp-reveal-item relative z-10 font-display-wide text-center text-white text-[clamp(2rem,4.5vw,4rem)] leading-[1.06] tracking-[-0.04em] max-w-[12ch]">
                {data.resultsTitle}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 border-t border-white/10">
              {data.results.map((r, idx) => (
                <div
                  key={r.label}
                  className={`sp-reveal-item py-10 md:py-12 md:px-8 flex flex-col justify-between gap-10 border-b border-white/10 ${
                    idx > 0 ? "md:border-l" : ""
                  }`}
                >
                  <div>
                    <div className="font-display-wide text-[clamp(2.4rem,4.4vw,4rem)] leading-none tracking-[-0.04em] text-white tabular-nums">
                      {r.value}
                    </div>
                    <p className="text-[15px] text-white/55 mt-4">{r.label}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCaseSelectById(r.caseId)}
                    className="inline-flex w-fit items-center gap-1.5 text-[14px] text-[#5553e2] hover:text-white transition-colors cursor-pointer group"
                  >
                    <span>{r.cta}</span>
                    <ArrowUpRight
                      size={15}
                      className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================
            11. INSIGHTS (shared editorial section)
            ============================================================ */}
        <Insights onOpenBooking={() => setBookingOpen(true)} />

        {/* ============================================================
            12. QUESTIONS WE GET — INTERACTIVE FAQ (.pd-faq)
            ============================================================ */}
        <section
          id="pd-faq"
          className="sp-reveal-group relative w-full bg-black text-white py-24 md:py-32 lg:py-36 border-t border-white/10"
        >
          <div className="w-full max-w-[1920px] mx-auto px-5 sm:px-7 lg:px-10 xl:px-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-14 md:mb-20">
              <div className="sp-reveal-item lg:col-span-5">
                <h2 className="font-display-wide text-[clamp(2rem,3.6vw,3.2rem)] leading-[1.08] tracking-[-0.04em] text-white">
                  {data.faqTitle}
                </h2>
              </div>
              <p className="sp-reveal-item lg:col-span-6 lg:col-start-7 text-[18px] md:text-[22px] leading-[1.42] tracking-[-0.02em] text-white/65">
                {data.faqLead}{" "}
                <a
                  href={`mailto:${BRAND.email}`}
                  className="text-white underline underline-offset-4 decoration-white/35 hover:decoration-white transition-colors whitespace-nowrap"
                >
                  {BRAND.email}
                </a>
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-start">
              {/* Left Founder/COO direct contact card */}
              <div className="sp-reveal-item lg:col-span-5 rounded-[6px] bg-[#0d0d0d] border border-white/10 p-8 md:p-10 flex flex-col gap-6">
                <div className="flex items-center gap-4">
                  <img
                    src={data.faqPerson.image}
                    alt={data.faqPerson.name}
                    className="w-14 h-14 rounded-full object-cover object-top bg-[#1a1a1a]"
                  />
                  <div>
                    <div className="text-[16px] font-medium text-white">
                      {data.faqPerson.name}
                    </div>
                    <div className="text-[13px] text-white/50 mt-0.5">
                      {data.faqPerson.role}
                    </div>
                  </div>
                </div>
                <div>
                  <h3 className="text-[20px] md:text-[22px] font-medium text-white tracking-[-0.025em]">
                    Got specifics to discuss?
                  </h3>
                  <p className="text-[14px] md:text-[15px] leading-[1.55] text-white/55 mt-2">
                    Tell us what you’ve built, where it’s stuck and where it needs
                    to go. We’ll come back with a clear scope, the right team and
                    a plan to get there.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setBookingOpen(true)}
                  className="f3-btn-solid h-12 px-6 text-[15px] w-fit"
                >
                  <span>Book a call</span>
                  <ArrowRight size={16} />
                </button>
              </div>

              {/* Right animated FAQ accordion */}
              <div className="sp-reveal-item lg:col-span-7 border-t border-white/12">
                {data.faqs.map((faq, idx) => {
                  const isOpen = openFaqIdx === idx;
                  return (
                    <div key={faq.question} className="border-b border-white/12">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                        className="w-full py-6 md:py-7 flex items-center justify-between gap-6 text-left cursor-pointer group"
                      >
                        <h3 className="text-[20px] md:text-[24px] leading-[1.25] tracking-[-0.025em] font-medium text-white group-hover:text-white/85 transition-colors">
                          {faq.question}
                        </h3>
                        <span
                          className="shrink-0 w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-white transition-all duration-300"
                          style={{
                            transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                            backgroundColor: isOpen ? "#5553e2" : "transparent",
                            borderColor: isOpen ? "#5553e2" : "rgba(255,255,255,0.18)",
                          }}
                        >
                          <ArrowDown size={15} />
                        </span>
                      </button>
                      <div
                        className="grid transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                        style={{
                          gridTemplateRows: isOpen ? "1fr" : "0fr",
                          opacity: isOpen ? 1 : 0,
                        }}
                      >
                        <div className="overflow-hidden">
                          <p className="pb-7 text-[15px] md:text-[16px] leading-[1.62] text-white/60 max-w-[60ch]">
                            {faq.answer}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 13. Shared Contact CTA */}
        <ContactCTA onOpenBooking={() => setBookingOpen(true)} />
      </main>

      <Footer onOpenBooking={() => setBookingOpen(true)} />

      <BookingModal
        open={bookingOpen}
        onClose={() => setBookingOpen(false)}
      />
      <CaseStudyModal
        caseStudy={activeCase}
        onClose={() => setActiveCase(null)}
        onBook={() => {
          setActiveCase(null);
          setBookingOpen(true);
        }}
      />
    </div>
  );
}
