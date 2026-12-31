"use client";

import React, { useEffect, useState } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CaseStudy } from "@/lib/data";
import { WORK_ARCHIVE } from "@/lib/workPages";
import Header from "./Header";
import Footer from "./Footer";
import { BookingModal, CaseStudyModal } from "./Overlays";

gsap.registerPlugin(ScrollTrigger);

interface WorkPageShellProps {
  children: (api: {
    openBooking: () => void;
    openCase: (cs: CaseStudy) => void;
    openCaseById: (id?: string) => void;
  }) => React.ReactNode;
  hideFooter?: boolean;
  disableLenis?: boolean;
}

export default function WorkPageShell({
  children,
  hideFooter = false,
  disableLenis = false,
}: WorkPageShellProps) {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [activeCase, setActiveCase] = useState<CaseStudy | null>(null);

  useEffect(() => {
    document.body.classList.remove("f3-loading", "f3-await-hero");
    document.body.classList.add("f3-intro-off");
    window.scrollTo(0, 0);
    return () => {
      document.body.classList.remove("f3-intro-off");
    };
  }, []);

  useEffect(() => {
    if (disableLenis) return;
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
  }, [disableLenis]);

  const openCaseById = (id?: string) => {
    const found = WORK_ARCHIVE.find((c) => c.id === id) ?? WORK_ARCHIVE[0];
    if (found) setActiveCase(found);
  };

  return (
    <div className="relative w-full min-h-screen bg-black text-white">
      <Header
        onOpenBooking={() => setBookingOpen(true)}
        onSelectCase={(id) => openCaseById(id)}
      />

      {children({
        openBooking: () => setBookingOpen(true),
        openCase: (cs) => setActiveCase(cs),
        openCaseById,
      })}

      {!hideFooter && <Footer onOpenBooking={() => setBookingOpen(true)} />}

      <BookingModal open={bookingOpen} onClose={() => setBookingOpen(false)} />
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
