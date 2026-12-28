"use client";

import React, { useEffect, useState } from "react";
import { CaseStudy } from "@/lib/data";
import { ArrowRight } from "./Icons";
import { X, Clock, Video, Globe, CheckCircle2 } from "lucide-react";

/* ==========================================================================
   1. BOOK A CALL MODAL (#bkd) — Dark Cal.com-style 3-column Intro Call Picker
   ========================================================================== */
interface BookingModalProps {
  open: boolean;
  onClose: () => void;
}

const DATES = [29, 30, 31, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
const SLOTS_24 = ["09:30", "10:30", "11:30", "14:00", "15:30", "16:30"];
const SLOTS_12 = ["09:30 am", "10:30 am", "11:30 am", "02:00 pm", "03:30 pm", "04:30 pm"];

export function BookingModal({ open, onClose }: BookingModalProps) {
  const [selectedDate, setSelectedDate] = useState(30);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [hour24, setHour24] = useState(true);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!open) {
      setSubmitted(false);
      setSelectedSlot(null);
    }
  }, [open]);

  if (!open) return null;

  const slots = hour24 ? SLOTS_24 : SLOTS_12;

  return (
    <div
      className="fixed inset-0 flex items-center justify-center p-4 sm:p-6 bg-black/65 backdrop-blur-md"
      style={{ zIndex: "var(--z-modal)" }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="bkd-title"
    >
      <div
        className="relative w-full max-w-[928px] max-h-[92vh] overflow-y-auto bg-[#0d0d0d] border border-white/12 rounded-[16px] p-6 sm:p-10 md:p-12 shadow-[0_40px_120px_rgba(0,0,0,0.9)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close booking dialog"
          className="absolute top-6 right-6 w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-white/70 hover:text-white hover:border-white/40 transition-colors cursor-pointer"
        >
          <X size={18} />
        </button>

        <div className="pr-12 mb-8">
          <h2
            id="bkd-title"
            className="font-display-wide text-[28px] md:text-[36px] leading-[1.1] tracking-[-0.03em] text-white"
          >
            Book an Intro Call
          </h2>
          <p className="mt-2.5 text-[15px] text-white/55 max-w-[56ch]">
            A product, a platform or just an idea? Spend thirty minutes with our
            founders — no sales deck, no handoffs.
          </p>
        </div>

        {submitted ? (
          <div className="py-16 flex flex-col items-center text-center gap-4 border border-white/10 rounded-[12px] bg-[#141414]">
            <CheckCircle2 size={42} className="text-[#a4e253]" />
            <h3 className="text-[24px] font-medium text-white">
              You’re booked for {selectedDate} Dec at {selectedSlot}
            </h3>
            <p className="text-[15px] text-white/55 max-w-[44ch]">
              We’ve prepared a calendar invite for{" "}
              <span className="text-white">{email || "your inbox"}</span> with a
              Google Meet link.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="f3-btn-outline mt-4"
            >
              Back to site
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 border border-white/10 rounded-[12px] overflow-hidden bg-[#0a0a0c]">
            {/* Left Meta Panel */}
            <div className="lg:col-span-4 p-6 border-b lg:border-b-0 lg:border-r border-white/10 flex flex-col gap-5">
              <div>
                <span className="text-[12px] uppercase tracking-[0.06em] text-[#5553e2]">
                  Delta X
                </span>
                <h3 className="text-[20px] font-medium text-white mt-1">
                  DX Intro Call
                </h3>
              </div>
              <div className="space-y-3 text-[14px] text-white/65">
                <div className="flex items-center gap-2.5">
                  <Clock size={15} className="text-white/40" />
                  <span>30 min</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Video size={15} className="text-white/40" />
                  <span>Google Meet</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Globe size={15} className="text-white/40" />
                  <span>Europe/London (GMT+0)</span>
                </div>
              </div>
            </div>

            {/* Center Mini Calendar */}
            <div className="lg:col-span-4 p-6 border-b lg:border-b-0 lg:border-r border-white/10">
              <div className="flex items-center justify-between mb-4">
                <span className="text-[14px] font-medium text-white">
                  Dec 2026 / Jan 2027
                </span>
                <span className="text-[11px] text-white/40">Select day</span>
              </div>
              <div className="grid grid-cols-7 gap-1.5 text-center text-[11px] text-white/40 mb-2">
                {["M", "T", "W", "T", "F", "S", "S"].map((d, idx) => (
                  <span key={`${d}-${idx}`}>{d}</span>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-1.5">
                {DATES.map((d) => {
                  const active = selectedDate === d;
                  return (
                    <button
                      key={d}
                      type="button"
                      onClick={() => {
                        setSelectedDate(d);
                        setSelectedSlot(null);
                      }}
                      className={`h-9 rounded-[6px] text-[13px] tabular-nums transition-colors cursor-pointer ${
                        active
                          ? "bg-[#5553e2] text-white font-medium"
                          : "bg-white/[0.04] text-white/75 hover:bg-white/12 hover:text-white"
                      }`}
                    >
                      {d}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Time Slots & Confirmation */}
            <div className="lg:col-span-4 p-6 flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <span className="text-[14px] font-medium text-white">
                  {selectedDate} {selectedDate >= 29 ? "Dec" : "Jan"}
                </span>
                <div className="flex rounded-full border border-white/12 p-0.5 text-[11px]">
                  <button
                    type="button"
                    onClick={() => setHour24(false)}
                    className={`px-2 py-0.5 rounded-full cursor-pointer ${
                      !hour24 ? "bg-white/15 text-white" : "text-white/50"
                    }`}
                  >
                    12h
                  </button>
                  <button
                    type="button"
                    onClick={() => setHour24(true)}
                    className={`px-2 py-0.5 rounded-full cursor-pointer ${
                      hour24 ? "bg-white/15 text-white" : "text-white/50"
                    }`}
                  >
                    24h
                  </button>
                </div>
              </div>

              {selectedSlot ? (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSubmitted(true);
                  }}
                  className="flex flex-col gap-3"
                >
                  <div className="text-[13px] text-[#5553e2]">
                    Selected: {selectedSlot}
                  </div>
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="h-10 px-3 rounded-[6px] bg-white/[0.05] border border-white/12 text-[14px] text-white placeholder:text-white/35 focus:outline-none focus:border-[#5553e2]"
                  />
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="work@company.com"
                    className="h-10 px-3 rounded-[6px] bg-white/[0.05] border border-white/12 text-[14px] text-white placeholder:text-white/35 focus:outline-none focus:border-[#5553e2]"
                  />
                  <button
                    type="submit"
                    className="h-10 rounded-full bg-white text-black text-[14px] font-medium hover:bg-[#5553e2] hover:text-white transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    Confirm call <ArrowRight />
                  </button>
                </form>
              ) : (
                <div className="grid grid-cols-2 gap-2">
                  {slots.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setSelectedSlot(slot)}
                      className="h-10 rounded-[6px] border border-white/12 text-[13px] text-white/85 hover:border-[#5553e2] hover:bg-[#5553e2]/15 transition-colors tabular-nums cursor-pointer"
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ==========================================================================
   2. CASE STUDY DETAIL OVERLAY
   ========================================================================== */
interface CaseStudyModalProps {
  caseStudy: CaseStudy | null;
  onClose: () => void;
  onBook: () => void;
}

export function CaseStudyModal({
  caseStudy,
  onClose,
  onBook,
}: CaseStudyModalProps) {
  useEffect(() => {
    if (!caseStudy) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [caseStudy, onClose]);

  if (!caseStudy) return null;

  return (
    <div
      className="fixed inset-0 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-md"
      style={{ zIndex: "var(--z-modal)" }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="relative w-full max-w-[960px] max-h-[90vh] overflow-y-auto overflow-x-hidden bg-[#0d0d0d] border border-white/12 rounded-[16px] shadow-[0_40px_120px_rgba(0,0,0,0.9)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative w-full aspect-[16/9] bg-[#141414] overflow-hidden">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/65 backdrop-blur-md border border-white/25 flex items-center justify-center text-white hover:bg-white hover:text-black transition-colors cursor-pointer"
          >
            <X size={18} />
          </button>
          <img
            src={caseStudy.image}
            alt={caseStudy.headline}
            className="w-full h-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(0,0,0,0.2) 0%, rgba(13,13,13,1) 100%)",
            }}
          />
          <div className="absolute bottom-6 left-6 right-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="inline-block px-2.5 py-1 rounded-[4px] bg-[#f43d06] text-white text-[12px] mb-3">
                {caseStudy.industry} · {caseStudy.year}
              </span>
              <h2 className="font-display-wide text-[28px] md:text-[40px] leading-[1.08] tracking-[-0.03em] text-white">
                {caseStudy.client}
              </h2>
            </div>
          </div>
        </div>

        <div className="p-6 sm:p-10 space-y-8">
          <p className="text-[20px] md:text-[24px] leading-[1.35] text-white font-medium">
            {caseStudy.headline}
          </p>

          <div className="grid grid-cols-2 gap-6 py-6 border-t border-b border-white/10">
            {caseStudy.stats.map((s) => (
              <div key={s.label}>
                <div className="font-display-wide text-[32px] text-white tabular-nums">
                  {s.value}
                </div>
                <div className="text-[13px] text-white/50 mt-1">{s.label}</div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-[15px] leading-[1.55] text-white/65">
            <div>
              <h4 className="text-[12px] uppercase tracking-[0.06em] text-white/40 mb-2">
                Overview
              </h4>
              <p>{caseStudy.overview}</p>
            </div>
            <div>
              <h4 className="text-[12px] uppercase tracking-[0.06em] text-white/40 mb-2">
                Challenge
              </h4>
              <p>{caseStudy.challenge}</p>
            </div>
            <div>
              <h4 className="text-[12px] uppercase tracking-[0.06em] text-white/40 mb-2">
                Outcome
              </h4>
              <p>{caseStudy.outcome}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/10">
            <div className="flex flex-wrap gap-2">
              {caseStudy.tags.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 rounded-full border border-white/15 text-[12px] text-white/75"
                >
                  {t}
                </span>
              ))}
            </div>
            <button
              type="button"
              onClick={() => {
                onClose();
                onBook();
              }}
              className="f3-btn-solid"
            >
              <span>Discuss a similar project</span>
              <ArrowRight />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
