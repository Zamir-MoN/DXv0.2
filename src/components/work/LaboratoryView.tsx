"use client";

import React, { useRef, useState } from "react";
import { ArrowUpRight, Grid, Move, RotateCcw, X } from "lucide-react";
import { LAB_EXPERIMENTS, LabExperiment } from "@/lib/workPages";
import WorkPageShell from "../WorkPageShell";

export default function LaboratoryView() {
  const [mode, setMode] = useState<"canvas" | "list">("canvas");
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [selected, setSelected] = useState<LabExperiment | null>(null);
  const dragRef = useRef({ startX: 0, startY: 0, originX: 0, originY: 0, moved: false });

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (mode !== "canvas" || e.button !== 0) return;
    if ((e.target as HTMLElement).closest("button, a")) return;
    setDragging(true);
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      originX: pan.x,
      originY: pan.y,
      moved: false,
    };
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    if (Math.hypot(dx, dy) > 4) dragRef.current.moved = true;
    setPan({
      x: dragRef.current.originX + dx,
      y: dragRef.current.originY + dy,
    });
  };

  const onPointerUp = () => setDragging(false);

  return (
    <WorkPageShell hideFooter={mode === "canvas"} disableLenis={mode === "canvas"}>
      {() => (
        <main className="relative w-full min-h-screen bg-[#070708] text-white">
          {/* Top floating lab toolbar */}
          <div className="fixed top-[var(--nav-h)] inset-x-0 z-30 pointer-events-none">
            <div className="w-full max-w-[1920px] mx-auto px-5 sm:px-7 lg:px-10 xl:px-14 py-5 flex flex-wrap items-center justify-between gap-4">
              <div className="pointer-events-auto flex items-center gap-3">
                <h1 className="font-display-wide text-[22px] md:text-[26px] tracking-[-0.03em] text-white">
                  Laboratory
                </h1>
                <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/70 border border-white/12 text-[12px] text-white/55">
                  <Move size={12} className="text-[#5553e2]" />
                  {mode === "canvas" ? "Drag to explore" : `${LAB_EXPERIMENTS.length} experiments`}
                </span>
              </div>

              <div className="pointer-events-auto flex items-center gap-2">
                {mode === "canvas" && (
                  <button
                    type="button"
                    onClick={() => setPan({ x: 0, y: 0 })}
                    className="h-10 px-3.5 rounded-full bg-black/75 backdrop-blur-md border border-white/14 text-[13px] text-white/75 hover:text-white inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <RotateCcw size={13} />
                    <span>Center</span>
                  </button>
                )}
                <div className="inline-flex rounded-full bg-black/75 backdrop-blur-md border border-white/14 p-1">
                  <button
                    type="button"
                    onClick={() => setMode("canvas")}
                    className={`h-8 px-4 rounded-full text-[13px] transition-colors cursor-pointer ${
                      mode === "canvas" ? "bg-white text-black font-medium" : "text-white/65 hover:text-white"
                    }`}
                  >
                    Canvas
                  </button>
                  <button
                    type="button"
                    onClick={() => setMode("list")}
                    className={`h-8 px-4 rounded-full text-[13px] inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                      mode === "list" ? "bg-white text-black font-medium" : "text-white/65 hover:text-white"
                    }`}
                  >
                    <Grid size={12} />
                    <span>List</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Endless Draggable Dot-Grid Spatial Canvas */}
          {mode === "canvas" ? (
            <div
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerCancel={onPointerUp}
              onPointerLeave={onPointerUp}
              className={`relative w-full h-screen overflow-hidden select-none ${
                dragging ? "cursor-grabbing" : "cursor-grab"
              }`}
              style={{
                backgroundImage:
                  "radial-gradient(rgba(255,255,255,0.12) 1px, transparent 1px)",
                backgroundSize: "34px 34px",
                backgroundPosition: `${pan.x}px ${pan.y}px`,
              }}
            >
              <div
                className="absolute left-1/2 top-1/2 will-change-transform"
                style={{
                  transform: `translate3d(${pan.x}px, ${pan.y}px, 0)`,
                }}
              >
                {LAB_EXPERIMENTS.map((exp) => (
                  <button
                    key={exp.id}
                    type="button"
                    onClick={() => {
                      if (!dragRef.current.moved) setSelected(exp);
                    }}
                    className="group absolute w-[260px] md:w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-[6px] bg-[#101013] border border-white/12 hover:border-[#5553e2] p-3 text-left shadow-[0_28px_70px_rgba(0,0,0,0.65)] transition-[border-color,box-shadow] cursor-pointer"
                    style={{
                      left: exp.x,
                      top: exp.y,
                      transform: `translate(-50%, -50%) rotate(${exp.rotate}deg)`,
                    }}
                  >
                    <div className="aspect-[16/10.5] rounded-[4px] overflow-hidden bg-black mb-3">
                      <img
                        src={exp.image}
                        alt={exp.title}
                        draggable={false}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex items-center justify-between text-[11px] font-mono text-white/45 mb-1">
                      <span>{exp.code}</span>
                      <span className="text-[#5553e2]">{exp.type}</span>
                    </div>
                    <div className="text-[15px] font-medium text-white truncate">
                      {exp.title}
                    </div>
                    <div className="text-[12px] text-white/45 mt-0.5">{exp.mix}</div>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            /* Clean List View */
            <section className="pt-[calc(var(--nav-h)+92px)] pb-28 w-full max-w-[1920px] mx-auto px-5 sm:px-7 lg:px-10 xl:px-14">
              <h2 className="font-display-wide text-[clamp(2rem,4vw,3.4rem)] tracking-[-0.04em] text-white mb-10">
                All experiments
              </h2>
              <div className="border-t border-white/12">
                {LAB_EXPERIMENTS.map((exp) => (
                  <button
                    key={exp.id}
                    type="button"
                    onClick={() => setSelected(exp)}
                    className="w-full text-left py-6 border-b border-white/12 grid grid-cols-1 md:grid-cols-12 gap-4 items-center hover:bg-white/[0.03] px-2 transition-colors cursor-pointer group"
                  >
                    <span className="md:col-span-2 font-mono text-[13px] text-white/45">
                      {exp.code}
                    </span>
                    <span className="md:col-span-4 text-[20px] font-medium text-white group-hover:text-[#8a88ff] transition-colors">
                      {exp.title}
                    </span>
                    <span className="md:col-span-2 text-[13px] text-[#5553e2]">
                      {exp.type}
                    </span>
                    <span className="md:col-span-3 text-[13px] text-white/50">
                      {exp.mix}
                    </span>
                    <span className="md:col-span-1 flex md:justify-end text-white/50 group-hover:text-white">
                      <ArrowUpRight size={17} />
                    </span>
                  </button>
                ))}
              </div>
            </section>
          )}

          {/* Experiment detail modal */}
          {selected && (
            <div
              className="fixed inset-0 z-[90] flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
              onClick={() => setSelected(null)}
            >
              <div
                className="relative w-full max-w-[680px] rounded-[10px] bg-[#0b0b0c] border border-white/14 overflow-hidden shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close experiment details"
                  className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/70 border border-white/15 flex items-center justify-center text-white hover:bg-white hover:text-black transition-colors cursor-pointer"
                >
                  <X size={16} />
                </button>
                <div className="aspect-[16/9] bg-black overflow-hidden">
                  <img
                    src={selected.image}
                    alt={selected.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-7 md:p-8 flex flex-col gap-4">
                  <div className="flex items-center gap-3 text-[12px] font-mono">
                    <span className="text-white/50">{selected.code}</span>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#5553e2]/20 text-[#9c9bff]">
                      {selected.type}
                    </span>
                    <span className="text-white/40">{selected.year}</span>
                  </div>
                  <h2 className="font-display-wide text-[28px] text-white tracking-[-0.03em]">
                    {selected.title}
                  </h2>
                  <p className="text-[15px] leading-[1.6] text-white/65">
                    {selected.description}
                  </p>
                  <div className="pt-4 border-t border-white/10 flex items-center justify-between text-[13px] text-white/50">
                    <span>{selected.mix}</span>
                    <span className="text-white/80">Delta X Lab Archive</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      )}
    </WorkPageShell>
  );
}
