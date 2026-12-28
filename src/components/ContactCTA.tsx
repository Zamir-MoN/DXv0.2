"use client";

import React, { useEffect, useRef, useState } from "react";
import { STUDIO_CLOCKS } from "@/lib/data";
import { ArrowRight } from "./Icons";

interface ContactCTAProps {
  onOpenBooking: () => void;
}

interface ClockReading {
  time: string;
  online: boolean;
}

/**
 * Format-3 signature electric-purple (#5553e2) Contact CTA Band (#cta):
 * - Interactive animated dot-matrix canvas that subtly reacts to cursor position
 * - Centered Sohne Breit 88px headline: "Bring the ambition. We’ll bring the team."
 * - Solid white pill "Start a project →"
 * - Overlapping bottom World Clocks strip bridging onto the top edge of #footer
 */
export default function ContactCTA({ onOpenBooking }: ContactCTAProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);
  const [clocks, setClocks] = useState<Record<string, ClockReading>>({});

  // Live ticking studio clocks
  useEffect(() => {
    const update = () => {
      const now = new Date();
      const map: Record<string, ClockReading> = {};
      for (const c of STUDIO_CLOCKS) {
        const timeStr = new Intl.DateTimeFormat("en-GB", {
          timeZone: c.timezone,
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(now);
        const hourNum = Number(timeStr.split(":")[0]);
        map[c.city] = {
          time: timeStr,
          online: hourNum >= 8 && hourNum < 19,
        };
      }
      setClocks(map);
    };
    update();
    const id = window.setInterval(update, 15000);
    return () => window.clearInterval(id);
  }, []);

  // Interactive dot-matrix background canvas — paused automatically when off-screen
  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const pointer = { x: -999, y: -999 };
    let rafId = 0;
    let w = 0;
    let h = 0;
    let inView = false;

    const resize = () => {
      const rect = section.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = rect.width;
      h = rect.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(section);

    const onMove = (e: PointerEvent) => {
      const rect = section.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
    };
    const onLeave = () => {
      pointer.x = -999;
      pointer.y = -999;
    };
    section.addEventListener("pointermove", onMove, { passive: true });
    section.addEventListener("pointerleave", onLeave);

    let t = 0;
    const draw = () => {
      if (!inView || document.hidden) {
        rafId = 0;
        return;
      }
      t += 0.015;
      ctx.clearRect(0, 0, w, h);

      const gap = w < 640 ? 28 : 34;
      for (let y = gap / 2; y < h; y += gap) {
        for (let x = gap / 2; x < w; x += gap) {
          const dx = x - pointer.x;
          const dy = y - pointer.y;
          const dist = Math.hypot(dx, dy);
          const influence = Math.max(0, 1 - dist / 180);
          const wave = Math.sin(t + x * 0.012 + y * 0.014) * 0.5 + 0.5;
          const r = 1.2 + influence * 2.4 + wave * 0.45;
          const alpha = 0.14 + influence * 0.42 + wave * 0.06;

          ctx.fillStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(x, y, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      rafId = requestAnimationFrame(draw);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView && !rafId) {
          rafId = requestAnimationFrame(draw);
        }
      },
      { threshold: 0.01 }
    );
    io.observe(section);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      io.disconnect();
      ro.disconnect();
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative w-full bg-[#5553e2] text-white pt-24 md:pt-32 lg:pt-36 pb-20 md:pb-24"
    >
      {/* Interactive dot-matrix canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
        aria-hidden="true"
      />

      <div className="f3-container relative z-10 flex flex-col items-center text-center">
        <span className="text-[18px] md:text-[20px] leading-[28px] tracking-[-0.4px] text-white/75 mb-5">
          Let’s talk
        </span>

        <h2 className="font-display-wide text-[clamp(2rem,5.4vw,5rem)] leading-[1.06] tracking-[-0.04em] text-white max-w-[18ch] [text-wrap:balance]">
          Bring the ambition. We’ll bring the team.
        </h2>

        <div className="mt-10 md:mt-12">
          <button
            type="button"
            onClick={onOpenBooking}
            className="f3-btn-solid f3-btn-solid-purple"
          >
            <span>Start a project</span>
            <ArrowRight />
          </button>
        </div>
      </div>

      {/* Overlapping World Clocks strip bridging onto top edge of #footer */}
      <div className="f3-container relative z-20 mt-20 md:mt-24 -mb-32 md:-mb-36">
        <div className="rounded-[4px] bg-black/18 backdrop-blur-md border border-white/15 px-6 md:px-8 py-6 md:py-7 shadow-[0_24px_60px_rgba(0,0,0,0.25)]">
          <div className="grid grid-cols-3 lg:grid-cols-5 gap-6">
            {STUDIO_CLOCKS.map((c) => {
              const reading = clocks[c.city] ?? { time: "--:--", online: true };
              return (
                <div
                  key={c.city}
                  className={`${c.mobileShow ? "flex" : "hidden lg:flex"} flex-col justify-between gap-2`}
                >
                  <div className="flex items-center justify-between gap-2 min-w-0">
                    <span className="text-[12px] sm:text-[13px] md:text-[14px] font-medium text-white truncate min-w-0">
                      {c.city}
                    </span>
                    <span
                      className={
                        reading.online
                          ? "ck-pulse shrink-0"
                          : "inline-block shrink-0 w-1.5 h-1.5 rounded-full bg-white/30"
                      }
                      title={reading.online ? "Online" : "Offline"}
                    />
                  </div>
                  <div className="font-display-wide text-[22px] sm:text-[26px] md:text-[30px] leading-none tracking-[-0.03em] text-white tabular-nums">
                    {reading.time}
                  </div>
                  <div className="text-[11px] md:text-[12px] text-white/60">
                    {c.offsetLabel} · {reading.online ? "Online" : "Offline"}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
