"use client";

import React, { useEffect, useRef, useState } from "react";
import { BrandWordmark } from "./Icons";

interface LoaderProps {
  onComplete: () => void;
  progressExternal?: number;
}

/**
 * Editorial full-screen loading overlay synchronized with the hero entrance.
 * Uses refs for external callbacks/progress so the effect runs STRICTLY ONCE
 * and never resets or traps the user on DX.glb download progress updates.
 */
export default function Loader({ onComplete, progressExternal = 0 }: LoaderProps) {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);
  const [hidden, setHidden] = useState(false);

  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;
  const externalRef = useRef(progressExternal);
  externalRef.current = progressExternal;

  useEffect(() => {
    document.body.classList.add("f3-loading");
    let current = 0;
    let finished = false;
    let exitTimer: number | null = null;
    let hideTimer: number | null = null;

    const finish = () => {
      if (finished) return;
      finished = true;
      window.clearInterval(tick);
      setProgress(100);
      exitTimer = window.setTimeout(() => {
        setExiting(true);
        document.body.classList.remove("f3-loading");
        onCompleteRef.current();
        hideTimer = window.setTimeout(() => setHidden(true), 700);
      }, 150);
    };

    const tick = window.setInterval(() => {
      const target = Math.max(current + 16, externalRef.current);
      current = Math.min(96, target);
      setProgress(current);
    }, 65);

    const fontsReady =
      typeof document !== "undefined" && "fonts" in document
        ? document.fonts.ready.catch(() => undefined)
        : Promise.resolve();

    const minPaint = new Promise((res) => setTimeout(res, 480));
    const maxWait = new Promise((res) => setTimeout(res, 1600));

    Promise.race([Promise.all([fontsReady, minPaint]), maxWait]).then(finish);

    return () => {
      window.clearInterval(tick);
      if (exitTimer !== null) window.clearTimeout(exitTimer);
      if (hideTimer !== null) window.clearTimeout(hideTimer);
      document.body.classList.remove("f3-loading");
    };
  }, []);

  if (hidden) return null;

  return (
    <div
      className="fixed inset-0 flex flex-col justify-between bg-black text-white select-none"
      style={{
        zIndex: "var(--z-loader)",
        padding: "var(--gutter)",
        transform: exiting ? "translate3d(0, -100%, 0)" : "translate3d(0, 0, 0)",
        transition: "transform 680ms cubic-bezier(0.76, 0, 0.24, 1)",
        pointerEvents: exiting ? "none" : "auto",
      }}
      aria-hidden={exiting}
    >
      <div className="flex items-center justify-between text-[13px] text-white/50 tracking-[-0.02em]">
        <BrandWordmark className="text-[14px] text-white" />
        <span className="tabular-nums">Digital Product Agency</span>
      </div>

      <div className="flex flex-col items-center justify-center gap-6">
        <div className="relative overflow-hidden">
          <div
            className="font-display-wide text-[clamp(2rem,5.5vw,4.75rem)] tracking-[-0.04em] text-white"
            style={{
              transform: exiting ? "translate3d(0,-30px,0)" : "translate3d(0,0,0)",
              opacity: exiting ? 0 : 1,
              transition: "transform 480ms cubic-bezier(0.22, 1, 0.36, 1), opacity 320ms ease",
            }}
          >
            DELTA <span className="text-[#5553e2]">—</span> X
          </div>
        </div>
        <div className="w-[min(280px,64vw)] h-[1px] bg-white/15 relative overflow-hidden">
          <div
            className="absolute inset-y-0 left-0 bg-[#5553e2]"
            style={{
              width: `${progress}%`,
              transition: "width 140ms ease-out",
            }}
          />
        </div>
      </div>

      <div className="flex items-end justify-between text-[13px] tracking-[-0.02em]">
        <span className="text-white/45">Loading experience</span>
        <span className="font-display-wide text-[clamp(1.75rem,3.5vw,2.75rem)] leading-none tabular-nums text-white">
          {String(Math.round(progress)).padStart(2, "0")}
          <span className="text-white/35 text-[0.55em] ml-1">%</span>
        </span>
      </div>
    </div>
  );
}
