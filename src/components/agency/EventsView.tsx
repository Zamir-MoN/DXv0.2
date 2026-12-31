"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Calendar, MapPin } from "lucide-react";
import { FEATURED_EVENT, PAST_EVENTS } from "@/lib/agencyPages";
import WorkPageShell from "../WorkPageShell";
import ContactCTA from "../ContactCTA";
import { ArrowRight } from "../Icons";

gsap.registerPlugin(ScrollTrigger);

function EventsContent({ openBooking }: { openBooking: () => void }) {
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from(".ev-in", {
        y: 26,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: "power3.out",
      });

      gsap.from(".ev-row", {
        y: 18,
        opacity: 0,
        duration: 0.65,
        stagger: 0.06,
        ease: "power2.out",
        scrollTrigger: {
          trigger: "#ev-past",
          start: "top 80%",
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <main ref={rootRef} className="w-full bg-black text-white">
      {/* HERO */}
      <section
        id="ev-hero"
        className="w-full border-b border-white/10"
        style={{ paddingTop: "calc(var(--nav-h) + 3.5rem)" }}
      >
        <div className="f3-container pb-16 md:pb-24">
          <nav
            aria-label="Breadcrumb"
            className="ev-in flex items-center gap-2 text-[13px] md:text-[14px] text-white/45 mb-12"
          >
            <Link href="/" className="hover:text-white transition-colors">
              Agency
            </Link>
            <span>›</span>
            <span className="text-white">Events</span>
          </nav>

          <h1 className="ev-in font-display-wide text-[clamp(2.3rem,5.4vw,5.1rem)] leading-[1.03] tracking-[-0.04em] text-white max-w-[16ch] [text-wrap:balance]">
            Where product thinking moves beyond the screen
          </h1>

          <p className="ev-in mt-7 text-[16px] md:text-[19px] leading-[1.52] text-white/55 max-w-[54ch]">
            From workshops with executives to candid evenings and talks on
            global stages, Delta X brings product leaders, designers and
            engineers into the same room.
          </p>
        </div>
      </section>

      {/* FEATURED / LATEST EVENT */}
      <section id="ev-latest" className="w-full py-20 md:py-28 border-b border-white/10">
        <div className="f3-container">
          <div className="ev-in flex items-center justify-between gap-4 mb-10">
            <h2 className="text-[22px] md:text-[26px] font-medium tracking-[-0.025em] text-white">
              Latest event
            </h2>
            <span className="px-3 py-1 rounded-full bg-[#f43d06]/15 border border-[#f43d06]/40 text-[12px] font-medium text-[#ff8662]">
              Upcoming · London
            </span>
          </div>

          <article className="ev-in grid grid-cols-1 lg:grid-cols-12 rounded-[8px] overflow-hidden border border-white/10 bg-[#0b0b0c]">
            <div className="lg:col-span-6 relative aspect-[16/10] lg:aspect-auto min-h-[280px] bg-[#141416]">
              <img
                src={FEATURED_EVENT.image}
                alt={FEATURED_EVENT.title}
                className="w-full h-full object-cover"
              />
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0.72) 100%)",
                }}
              />
              <div className="absolute bottom-6 left-6 right-6 flex flex-wrap items-center gap-3 text-[13px] text-white/90">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/70 backdrop-blur-md border border-white/12">
                  <Calendar size={13} className="text-[#5553e2]" />
                  {FEATURED_EVENT.date}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/70 backdrop-blur-md border border-white/12">
                  <MapPin size={13} className="text-[#f43d06]" />
                  {FEATURED_EVENT.location}
                </span>
              </div>
            </div>

            <div className="lg:col-span-6 p-7 md:p-10 lg:p-12 flex flex-col justify-between gap-8">
              <div>
                <h3 className="font-display-wide text-[clamp(1.8rem,3.2vw,2.75rem)] leading-[1.08] tracking-[-0.035em] text-white">
                  {FEATURED_EVENT.title}
                </h3>

                <div className="mt-6 space-y-4 text-[15px] leading-[1.6] text-white/62">
                  {FEATURED_EVENT.description?.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>

                {FEATURED_EVENT.highlights && (
                  <ul className="mt-7 pt-6 border-t border-white/10 space-y-2.5 text-[14px] text-white/80">
                    {FEATURED_EVENT.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#5553e2] mt-2 shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={openBooking}
                  className="f3-btn-solid"
                >
                  <span>Request an invite</span>
                  <ArrowRight />
                </button>
                <button
                  type="button"
                  onClick={openBooking}
                  className="f3-btn-outline"
                >
                  <span>Speak or host with us</span>
                  <ArrowRight />
                </button>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* PAST EVENTS */}
      <section id="ev-past" className="w-full py-20 md:py-28">
        <div className="f3-container">
          <div className="flex flex-wrap items-end justify-between gap-4 pb-8 border-b border-white/10 mb-2">
            <div>
              <span className="text-[12px] uppercase tracking-[0.08em] text-white/40 block mb-2">
                {PAST_EVENTS.length} past events
              </span>
              <h2 className="font-display-wide text-[clamp(1.9rem,3.6vw,3.1rem)] leading-[1.08] tracking-[-0.035em] text-white">
                Past events
              </h2>
            </div>
            <p className="text-[14px] text-white/45 max-w-[38ch]">
              Talks, roundtables and debates hosted across London and online
              throughout 2026.
            </p>
          </div>

          <div className="divide-y divide-white/10 border-b border-white/10">
            {PAST_EVENTS.map((ev) => (
              <article
                key={ev.id}
                className="ev-row group py-7 md:py-8 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start transition-colors hover:bg-white/[0.02] px-3 -mx-3 rounded-[6px]"
              >
                <div className="lg:col-span-3 flex items-center gap-3">
                  <span className="text-[14px] text-white/50 tabular-nums whitespace-nowrap">
                    {ev.date}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full border border-white/12 text-[11px] text-white/70">
                    {ev.tag}
                  </span>
                </div>

                <div className="lg:col-span-7">
                  <h3 className="text-[20px] md:text-[23px] font-medium tracking-[-0.025em] text-white group-hover:text-[#b4b3ff] transition-colors">
                    {ev.title}
                  </h3>
                  <p className="mt-2 text-[14px] md:text-[15px] leading-[1.55] text-white/52 max-w-[60ch]">
                    {ev.summary}
                  </p>
                </div>

                <div className="lg:col-span-2 flex items-center lg:justify-end gap-2 text-[13px] text-white/45">
                  <span>{ev.location}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ContactCTA onOpenBooking={openBooking} />
    </main>
  );
}

export default function EventsView() {
  return (
    <WorkPageShell>
      {({ openBooking }) => <EventsContent openBooking={openBooking} />}
    </WorkPageShell>
  );
}
