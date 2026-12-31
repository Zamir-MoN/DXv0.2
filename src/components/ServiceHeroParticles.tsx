"use client";

import React, { useEffect, useRef } from "react";
import { ServiceSlug } from "@/lib/servicePages";

interface Pt {
  x: number;
  y: number;
  z: number;
  size: number;
  kind: 0 | 1 | 2; // 0 = crisp white, 1 = royal indigo (#5250f5), 2 = soft ice-blue rim
  phase: number;
  vx?: number;
  vy?: number;
}

function makeRng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/** Point-in-polygon helper for real stippled world continent masks */
function inPoly(lat: number, lon: number, poly: [number, number][]): boolean {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i][1];
    const yi = poly[i][0];
    const xj = poly[j][1];
    const yj = poly[j][0];
    const intersect =
      yi > lat !== yj > lat && lon < ((xj - xi) * (lat - yi)) / (yj - yi + 1e-9) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

// Accurate simplified silhouettes (lat, lon in degrees) for crisp recognizable continents
const AFRICA: [number, number][] = [
  [35, -6], [37, 10], [32, 16], [31, 32], [22, 37], [12, 43],
  [11, 51], [2, 45], [-10, 40], [-24, 35], [-34, 25], [-34, 18],
  [-18, 12], [-5, 11], [4, 9], [5, -4], [14, -17], [24, -15], [32, -9],
];
const EUROPE: [number, number][] = [
  [36, -9], [43, -9], [48, -5], [51, 2], [55, 8], [58, 10],
  [63, 6], [70, 20], [70, 32], [65, 42], [55, 44], [46, 38],
  [44, 28], [41, 25], [37, 22], [40, 18], [44, 12], [43, 3], [36, -5],
];
const MIDDLE_EAST_ASIA: [number, number][] = [
  [32, 34], [38, 30], [42, 42], [52, 48], [62, 55], [66, 80],
  [54, 88], [40, 74], [24, 68], [16, 73], [22, 60], [12, 45],
  [21, 39], [29, 34],
];
const S_AMERICA: [number, number][] = [
  [10, -76], [10, -62], [2, -50], [-8, -35], [-22, -41],
  [-36, -55], [-52, -68], [-50, -75], [-30, -72], [-12, -77], [0, -80],
];
const N_AMERICA: [number, number][] = [
  [16, -96], [20, -87], [28, -82], [38, -75], [48, -62],
  [58, -66], [64, -85], [68, -110], [60, -135], [48, -125],
  [34, -120], [22, -108],
];
const GREENLAND: [number, number][] = [
  [60, -44], [68, -24], [78, -20], [82, -40], [76, -62], [66, -54],
];
const UK_IRELAND: [number, number][] = [
  [50, -5], [58, -5], [58, 1], [51, 2],
];

function isLand(latDeg: number, lonDeg: number): boolean {
  return (
    inPoly(latDeg, lonDeg, AFRICA) ||
    inPoly(latDeg, lonDeg, EUROPE) ||
    inPoly(latDeg, lonDeg, MIDDLE_EAST_ASIA) ||
    inPoly(latDeg, lonDeg, S_AMERICA) ||
    inPoly(latDeg, lonDeg, N_AMERICA) ||
    inPoly(latDeg, lonDeg, GREENLAND) ||
    inPoly(latDeg, lonDeg, UK_IRELAND)
  );
}

/** Convert (latDeg, lonDeg) to canvas coords where -z is FRONT toward camera, +x is RIGHT, -y is UP */
function sph(latDeg: number, lonDeg: number, r = 1): [number, number, number] {
  const lat = (latDeg * Math.PI) / 180;
  const lon = (lonDeg * Math.PI) / 180;
  const c = Math.cos(lat);
  return [r * c * Math.sin(lon), -r * Math.sin(lat), -r * c * Math.cos(lon)];
}

function buildScene(slug: ServiceSlug): { shape: Pt[]; arc: Pt[]; dust: Pt[] } {
  const rand = makeRng(
    slug === "websites"
      ? 707
      : slug === "mobile-applications"
        ? 808
        : slug === "digital-platforms"
          ? 909
          : 1111
  );

  const shape: Pt[] = [];
  const arc: Pt[] = [];
  const dust: Pt[] = [];

  if (slug === "websites") {
    // Ultra-dense pinpoint stippled world globe showing Europe & Africa clearly in vibrant indigo + bright white rim
    const count = 9500;
    for (let i = 0; i < count; i++) {
      // Uniform Fibonacci-ish random sphere distribution
      const u = rand() * 2 - 1;
      const latDeg = (Math.asin(u) * 180) / Math.PI;
      const lonDeg = rand() * 360 - 180;
      const land = isLand(latDeg, lonDeg);

      if (!land) {
        // Sparse faint ocean stipple so continents pop sharply like Format-3
        if (rand() > 0.14) continue;
        const [x, y, z] = sph(latDeg, lonDeg, 0.995);
        shape.push({
          x,
          y,
          z,
          size: 0.55 + rand() * 0.45,
          kind: 0,
          phase: rand() * Math.PI * 2,
        });
        continue;
      }

      const [x, y, z] = sph(latDeg, lonDeg, 1.0 + (rand() - 0.5) * 0.015);
      // Slight stippled edge shimmer & electric-indigo land coloring
      const isHighlight = rand() > 0.93;
      shape.push({
        x,
        y,
        z,
        size: isHighlight ? 1.15 + rand() * 0.55 : 0.72 + rand() * 0.62,
        kind: isHighlight ? 2 : 1,
        phase: rand() * Math.PI * 2,
      });
    }

    // Crisp bright white stippled crescent concentrated on the left/front rim (negative x, negative z)
    for (let i = 0; i < 2400; i++) {
      const u = rand() * 2 - 1;
      const lat = Math.asin(u);
      const lon = -Math.PI * 0.65 + rand() * Math.PI * 0.6;
      const c = Math.cos(lat);
      const x = c * Math.sin(lon);
      const y = -u;
      const z = -c * Math.cos(lon);
      const onRim = x < -0.2;
      if (!onRim && rand() > 0.25) continue;
      shape.push({
        x,
        y,
        z,
        size: 0.58 + rand() * 0.72,
        kind: 0,
        phase: rand() * Math.PI * 2,
      });
    }

    // Fixed glowing tilted C-arc meridian cradle & bottom stand stem (kept sharp in globe plane)
    const arcR = 1.1;
    // Left sweeping arc from bottom (90deg) around left side (180deg) to top (270deg)
    for (let i = 0; i < 1050; i++) {
      const frac = i / 1050;
      const ang = Math.PI * 0.46 + frac * Math.PI * 1.08;
      const jitterR = (rand() - 0.5) * 0.044 * (0.45 + Math.abs(frac - 0.5));
      const jitterZ = (rand() - 0.5) * 0.04;
      const r = arcR + jitterR;
      arc.push({
        x: Math.cos(ang) * r,
        y: Math.sin(ang) * r,
        z: jitterZ,
        size: 0.65 + rand() * 0.85,
        kind: 0,
        phase: rand() * Math.PI * 2,
      });
    }

    // Bright finial flare at north end of the C-arc
    const topAng = Math.PI * 1.54;
    const tx = Math.cos(topAng) * arcR;
    const ty = Math.sin(topAng) * arcR;
    for (let i = 0; i < 160; i++) {
      const rr = rand() * 0.075;
      const a = rand() * Math.PI * 2;
      arc.push({
        x: tx + Math.cos(a) * rr,
        y: ty + Math.sin(a) * rr,
        z: (rand() - 0.5) * 0.04,
        size: 0.7 + rand() * 0.9,
        kind: 0,
        phase: rand() * Math.PI * 2,
      });
    }

    // Solid glowing bottom stand stem connecting south pole straight down to the stats band
    const botAng = Math.PI * 0.46;
    const bx = Math.cos(botAng) * arcR;
    const by = Math.sin(botAng) * arcR;
    for (let i = 0; i < 340; i++) {
      const t = i / 340;
      arc.push({
        x: bx + (rand() - 0.5) * (0.07 + t * 0.05),
        y: by + t * 0.52,
        z: (rand() - 0.5) * 0.05,
        size: 0.68 + rand() * 0.82,
        kind: 0,
        phase: rand() * Math.PI * 2,
      });
    }
    // Pin connector between arc and globe bottom
    for (let i = 0; i < 90; i++) {
      const t = rand();
      arc.push({
        x: bx * (0.9 + 0.1 * t) + (rand() - 0.5) * 0.03,
        y: by * (0.9 + 0.1 * t) + (rand() - 0.5) * 0.03,
        z: (rand() - 0.5) * 0.03,
        size: 0.65 + rand() * 0.7,
        kind: 0,
        phase: rand() * Math.PI * 2,
      });
    }
  } else if (slug === "mobile-applications") {
    const w = 0.56;
    const h = 1.06;
    const d = 0.075;
    for (let i = 0; i < 4200; i++) {
      const r = rand();
      let x = 0;
      let y = 0;
      let z = 0;
      let kind: 0 | 1 | 2 = 0;
      if (r < 0.72) {
        x = (rand() - 0.5) * w * 2;
        y = (rand() - 0.5) * h * 2;
        z = rand() > 0.5 ? d : -d;
        const onScreen = Math.abs(x) < w * 0.86 && Math.abs(y) < h * 0.88;
        if (onScreen && z > 0 && y > -0.35 && y < 0.52) kind = rand() > 0.12 ? 1 : 2;
        else if (onScreen && z > 0 && rand() > 0.45) continue;
      } else {
        const edge = Math.floor(rand() * 4);
        if (edge === 0) { x = -w; y = (rand() - 0.5) * h * 2; }
        else if (edge === 1) { x = w; y = (rand() - 0.5) * h * 2; }
        else if (edge === 2) { y = -h; x = (rand() - 0.5) * w * 2; }
        else { y = h; x = (rand() - 0.5) * w * 2; }
        z = (rand() - 0.5) * d * 2;
      }
      shape.push({ x, y, z, size: 0.65 + rand() * 0.7, kind, phase: rand() * Math.PI * 2 });
    }
    for (let i = 0; i < 1100; i++) {
      const a = rand() * Math.PI * 2;
      const rr = 0.88 + (rand() - 0.5) * 0.18;
      arc.push({
        x: Math.cos(a) * rr,
        y: 1.18 + (rand() - 0.5) * 0.03,
        z: Math.sin(a) * rr,
        size: 0.6 + rand() * 0.75,
        kind: rand() > 0.72 ? 1 : 0,
        phase: rand() * Math.PI * 2,
      });
    }
  } else if (slug === "digital-platforms") {
    const layers = [-0.56, 0, 0.56];
    layers.forEach((ly, li) => {
      for (let i = 0; i < 1600; i++) {
        const edge = rand() < 0.36;
        let x = (rand() - 0.5) * 1.75;
        let z = (rand() - 0.5) * 1.75;
        if (edge) {
          if (rand() > 0.5) x = rand() > 0.5 ? 0.875 : -0.875;
          else z = rand() > 0.5 ? 0.875 : -0.875;
        }
        shape.push({
          x,
          y: ly + (rand() - 0.5) * 0.025,
          z,
          size: edge ? 0.82 + rand() * 0.6 : 0.55 + rand() * 0.55,
          kind: li === 1 ? (edge ? 2 : 1) : 0,
          phase: rand() * Math.PI * 2,
        });
      }
    });
    for (const [cx, cz] of [
      [-0.875, -0.875], [0.875, -0.875], [-0.875, 0.875], [0.875, 0.875], [0, 0],
    ]) {
      for (let i = 0; i < 180; i++) {
        shape.push({
          x: cx + (rand() - 0.5) * 0.025,
          y: (rand() - 0.5) * 1.25,
          z: cz + (rand() - 0.5) * 0.025,
          size: 0.68 + rand() * 0.65,
          kind: cx === 0 ? 1 : 0,
          phase: rand() * Math.PI * 2,
        });
      }
    }
  } else {
    for (let i = 0; i < 4200; i++) {
      const u = rand() * 2 - 1;
      const phi = rand() * Math.PI * 2;
      const c = Math.sqrt(Math.max(0, 1 - u * u));
      const r = 0.96 + (rand() - 0.5) * 0.06;
      const wave = Math.sin(phi * 4 + u * 5);
      shape.push({
        x: r * c * Math.cos(phi),
        y: r * u,
        z: r * c * Math.sin(phi),
        size: 0.62 + rand() * 0.72,
        kind: wave > 0.2 ? 1 : wave > 0.02 ? 2 : 0,
        phase: rand() * Math.PI * 2,
      });
    }
    for (let i = 0; i < 1200; i++) {
      const u = rand() * 2 - 1;
      const phi = rand() * Math.PI * 2;
      const c = Math.sqrt(Math.max(0, 1 - u * u));
      const r = 0.38 * (0.35 + rand() * 0.65);
      shape.push({
        x: r * c * Math.cos(phi),
        y: r * u,
        z: r * c * Math.sin(phi),
        size: 0.75 + rand() * 0.75,
        kind: 1,
        phase: rand() * Math.PI * 2,
      });
    }
  }

  // Sweeping upper-right particle plume bursting off the right edge of the globe (exact Format-3 look!)
  for (let i = 0; i < 1500; i++) {
    const t = rand();
    // Spread mostly toward right and upper-right, thinning nicely
    const spread = 0.35 + t * 2.1;
    const x = 0.45 + t * 3.1 + (rand() - 0.5) * 0.7;
    const y = (rand() - 0.55) * spread - t * 1.1;
    const z = (rand() - 0.5) * 1.2;
    dust.push({
      x,
      y,
      z,
      size: 0.5 + rand() * 1.05,
      kind: 0,
      phase: rand() * Math.PI * 2,
      vx: 0.02 + rand() * 0.04,
      vy: -0.015 - rand() * 0.025,
    });
  }

  // Sparse full-viewport pinpoint background starfield (continues right behind header & left title!)
  for (let i = 0; i < 380; i++) {
    dust.push({
      x: (rand() - 0.5) * 8.4,
      y: (rand() - 0.5) * 4.8,
      z: (rand() - 0.5) * 2.0,
      size: 0.55 + rand() * 1.1,
      kind: 0,
      phase: rand() * Math.PI * 2,
      vx: (rand() - 0.5) * 0.008,
      vy: (rand() - 0.5) * 0.006,
    });
  }

  return { shape, arc, dust };
}

interface ServiceHeroParticlesProps {
  slug: ServiceSlug;
}

export default function ServiceHeroParticles({ slug }: ServiceHeroParticlesProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const { shape, arc, dust } = buildScene(slug);

    // Pre-rendered ULTRA-CRISP pinpoint dot sprites (tiny sharp bright core + restrained soft rim glow)
    const makeDot = (core: string, mid: string, edge: string) => {
      const c = document.createElement("canvas");
      c.width = 16;
      c.height = 16;
      const g = c.getContext("2d");
      if (g) {
        const grad = g.createRadialGradient(8, 8, 0.2, 8, 8, 8);
        grad.addColorStop(0, core);
        grad.addColorStop(0.28, mid);
        grad.addColorStop(0.55, edge);
        grad.addColorStop(1, "rgba(0,0,0,0)");
        g.fillStyle = grad;
        g.fillRect(0, 0, 16, 16);
      }
      return c;
    };

    const whiteDot = makeDot(
      "rgba(255,255,255,1)",
      "rgba(245,246,255,0.88)",
      "rgba(180,190,255,0.16)"
    );
    const indigoDot = makeDot(
      "rgba(128,125,255,1)",
      "rgba(88,85,240,0.92)",
      "rgba(65,60,210,0.18)"
    );
    const iceDot = makeDot(
      "rgba(235,236,255,1)",
      "rgba(155,158,255,0.88)",
      "rgba(88,85,240,0.18)"
    );

    let w = 0;
    let h = 0;
    let dpr = 1;
    const fit = () => {
      const parent = canvas.parentElement;
      w = parent?.clientWidth || window.innerWidth;
      h = parent?.clientHeight || window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(w * dpr));
      canvas.height = Math.max(1, Math.round(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    fit();
    const ro = new ResizeObserver(fit);
    if (canvas.parentElement) ro.observe(canvas.parentElement);

    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    const onMove = (e: PointerEvent) => {
      mouse.tx = (e.clientX / window.innerWidth - 0.5) * 0.22;
      mouse.ty = (e.clientY / window.innerHeight - 0.5) * 0.14;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    let inView = true;
    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
      },
      { threshold: 0.01 }
    );
    io.observe(canvas);

    let rafId = 0;
    const start = performance.now();
    let prev = start;

    const render = (now: number) => {
      rafId = requestAnimationFrame(render);
      if (!inView || document.hidden) return;

      const dt = Math.min((now - prev) / 1000, 0.05);
      prev = now;
      const t = prefersReduced ? 0 : (now - start) / 1000;

      mouse.x += (mouse.tx - mouse.x) * Math.min(1, dt * 3);
      mouse.y += (mouse.ty - mouse.y) * Math.min(1, dt * 3);

      ctx.clearRect(0, 0, w, h);

      const isMobile = w < 860;
      // Framed cleanly so top finial, C-arc, entire globe, and bottom stand stem all show!
      const cx = isMobile ? w * 0.5 : w * 0.57;
      const cy = isMobile ? h * 0.43 : h * 0.62;
      const scale = isMobile
        ? Math.min(w, h) * 0.3
        : Math.min(w * 0.172, h * 0.35);

      const fov = 4.4;
      // Show Europe + Africa front-center with gentle slow oscillation
      const baseLon = slug === "websites" ? -0.18 : 0;
      const spin = slug === "websites" ? Math.sin(t * 0.16) * 0.24 : t * 0.18;
      const rotY = baseLon + spin + mouse.x;
      const rotX = (slug === "digital-platforms" ? 0.46 : 0.14) + mouse.y * 0.6;
      const tiltZ = slug === "websites" ? 0.22 : slug === "mobile-applications" ? -0.14 : 0;

      const cyR = Math.cos(rotY);
      const syR = Math.sin(rotY);
      const cxR = Math.cos(rotX);
      const sxR = Math.sin(rotX);
      const czR = Math.cos(tiltZ);
      const szR = Math.sin(tiltZ);

      // Soft ambient royal-purple rim aura strictly inside the globe footprint
      const aura = ctx.createRadialGradient(
        cx - scale * 0.1,
        cy,
        scale * 0.15,
        cx,
        cy,
        scale * 1.18
      );
      aura.addColorStop(0, "rgba(75,72,225,0.2)");
      aura.addColorStop(0.6, "rgba(45,42,155,0.08)");
      aura.addColorStop(1, "rgba(0,0,0,0)");
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = aura;
      ctx.fillRect(0, 0, w, h);

      ctx.globalCompositeOperation = "lighter";

      // 1. Crisp pinpoint drifting dust plume + starfield
      for (let i = 0; i < dust.length; i++) {
        const p = dust[i];
        const dx = p.x + Math.sin(t * 0.25 + p.phase) * 0.04 + (p.vx ?? 0) * ((t * 0.6) % 10);
        const dy = p.y + Math.cos(t * 0.22 + p.phase) * 0.04 + (p.vy ?? 0) * ((t * 0.6) % 10);
        const dz = p.z + fov + 0.8;
        if (dz <= 0.4) continue;
        const k = fov / dz;
        const sx = cx + dx * scale * k;
        const sy = cy + dy * scale * k;
        if (sx < -6 || sx > w + 6 || sy < -6 || sy > h + 6) continue;
        const tw = 0.28 + 0.62 * (0.5 + 0.5 * Math.sin(t * 1.9 + p.phase));
        const r = Math.max(1.1, p.size * k * 2.15);
        ctx.globalAlpha = tw * Math.min(0.95, k * 0.82);
        ctx.drawImage(whiteDot, sx - r, sy - r, r * 2, r * 2);
      }

      // 2. Main ultra-dense stippled globe/sculpture (rotated around Y, then X, then fixed tiltZ)
      for (let i = 0; i < shape.length; i++) {
        const p = shape[i];
        const x1 = p.x * cyR - p.z * syR;
        const z1 = p.x * syR + p.z * cyR;
        const y2 = p.y * cxR - z1 * sxR;
        const z2 = p.y * sxR + z1 * cxR;
        const x3 = x1 * czR - y2 * szR;
        const y3 = x1 * szR + y2 * czR;

        // Cull far back-hemisphere points slightly harder so front continents stay razor-sharp
        if (z2 > 0.22 && p.kind === 1) continue;

        const dz = z2 + fov;
        if (dz <= 0.4) continue;
        const k = fov / dz;
        const sx = cx + x3 * scale * k;
        const sy = cy + y3 * scale * k;
        if (sx < -8 || sx > w + 8 || sy < -8 || sy > h + 8) continue;

        // Strong front/left lighting: crisp blazing white left crescent, vivid royal indigo Africa/Europe
        const front = Math.max(0, Math.min(1, (0.55 - z2) * 0.9));
        // Dissolve right edge gracefully into the particle plume on Websites globe
        const rightFade =
          slug === "websites"
            ? Math.max(0.1, Math.min(1, (1.08 - x1) * 1.45))
            : 1;

        const alpha = Math.min(1, (0.28 + front * 0.72) * rightFade);
        if (alpha < 0.06) continue;

        const sprite = p.kind === 1 ? indigoDot : p.kind === 2 ? iceDot : whiteDot;
        const r = Math.max(0.95, p.size * k * (p.kind === 1 ? 1.85 : 1.75));
        ctx.globalAlpha = alpha * (p.kind === 1 ? 0.96 : 0.9);
        ctx.drawImage(sprite, sx - r, sy - r, r * 2, r * 2);
      }

      // 3. Fixed glowing tilted C-arc meridian cradle & bottom stem (never spins away)
      for (let i = 0; i < arc.length; i++) {
        const p = arc[i];
        const x3 = p.x * czR - p.y * szR;
        const y3 = p.x * szR + p.y * czR;
        const dz = p.z + fov;
        if (dz <= 0.4) continue;
        const k = fov / dz;
        const sx = cx + x3 * scale * k;
        const sy = cy + y3 * scale * k;
        if (sx < -10 || sx > w + 10 || sy < -10 || sy > h + 10) continue;
        const tw = 0.78 + 0.22 * Math.sin(t * 2.2 + p.phase);
        const r = Math.max(1.0, p.size * k * 1.9);
        ctx.globalAlpha = Math.min(1, tw * 0.95);
        ctx.drawImage(p.kind === 1 ? indigoDot : whiteDot, sx - r, sy - r, r * 2, r * 2);
      }

      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = 1;
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, [slug]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none select-none"
      aria-hidden="true"
    />
  );
}
