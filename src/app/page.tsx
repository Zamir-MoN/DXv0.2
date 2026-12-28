"use client";

import React, { useCallback, useEffect, useState } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CASE_STUDIES, CaseStudy } from "@/lib/data";

import Loader from "@/components/Loader";
import Header from "@/components/Header";
import HeroStage from "@/components/HeroStage";
import Services from "@/components/Services";
import CaseStudies from "@/components/CaseStudies";
import WhoTransition from "@/components/WhoTransition";
import Awards from "@/components/Awards";
import Testimonials from "@/components/Testimonials";
import Insights from "@/components/Insights";
import ContactCTA from "@/components/ContactCTA";
import Footer from "@/components/Footer";
import { BookingModal, CaseStudyModal } from "@/components/Overlays";

gsap.registerPlugin(ScrollTrigger);

export default function HomePage() {
  const [modelProgress, setModelProgress] = useState(0);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [activeCase, setActiveCase] = useState<CaseStudy | null>(null);
  const [introDone, setIntroDone] = useState(false);
  const [heroRevealed, setHeroRevealed] = useState(false);

  // Synced entrance gate: hold header/logo/text until AeroShards background intro completes
  useEffect(() => {
    if (!heroRevealed) {
      document.body.classList.add("f3-await-hero");
    } else {
      document.body.classList.remove("f3-await-hero");
    }
    return () => {
      document.body.classList.remove("f3-await-hero");
    };
  }, [heroRevealed]);

  // Safety fallback: never leave hero stuck hidden if WebGPU is slow or unavailable
  useEffect(() => {
    if (!introDone || heroRevealed) return;
    const t = window.setTimeout(() => setHeroRevealed(true), 3200);
    return () => window.clearTimeout(t);
  }, [introDone, heroRevealed]);

  const handleShardsIntroComplete = useCallback(() => {
    setHeroRevealed(true);
  }, []);

  // Always start cleanly at the top hero on fresh reload (prevents restoring mid-Showreel/Pendragon)
  useEffect(() => {
    if (typeof window !== "undefined" && "scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    window.scrollTo(0, 0);
  }, []);

  // Sync Lenis smooth scroll with GSAP ScrollTrigger
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const raf = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(raf);
    // Avoid zero lagSmoothing which causes giant frame-jump snaps after a heavy GPU frame
    gsap.ticker.lagSmoothing(1000, 16);

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, []);

  // Refresh ScrollTrigger once loader clears
  useEffect(() => {
    if (introDone) {
      const t = window.setTimeout(() => ScrollTrigger.refresh(), 200);
      return () => window.clearTimeout(t);
    }
  }, [introDone]);

  const handleLoaderComplete = useCallback(() => {
    setIntroDone(true);
  }, []);

  const handleSelectCaseById = useCallback((id: string) => {
    const found = CASE_STUDIES.find((c) => c.id === id);
    if (found) setActiveCase(found);
  }, []);

  return (
    <main className="relative w-full min-h-screen bg-black text-white overflow-x-clip">
      <Loader onComplete={handleLoaderComplete} progressExternal={modelProgress} />

      <Header
        onOpenBooking={() => setBookingOpen(true)}
        onSelectCase={handleSelectCaseById}
      />

      <HeroStage
        onModelProgress={setModelProgress}
        heroRevealed={heroRevealed}
        onShardsIntroComplete={handleShardsIntroComplete}
      />

      <Services onOpenBooking={() => setBookingOpen(true)} />

      <CaseStudies onSelectCase={setActiveCase} />

      <WhoTransition onOpenBooking={() => setBookingOpen(true)} />

      <Awards />

      <Testimonials onSelectCase={setActiveCase} />

      <Insights onOpenBooking={() => setBookingOpen(true)} />

      <ContactCTA onOpenBooking={() => setBookingOpen(true)} />

      <Footer onOpenBooking={() => setBookingOpen(true)} />

      <BookingModal open={bookingOpen} onClose={() => setBookingOpen(false)} />

      <CaseStudyModal
        caseStudy={activeCase}
        onClose={() => setActiveCase(null)}
        onBook={() => setBookingOpen(true)}
      />
    </main>
  );
}
