import React from "react";

/** Arrow right icon with crisp stroke matching Format-3 */
export function ArrowRight({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`f3-arrow shrink-0 ${className}`}
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M3 8H13M13 8L8.5 3.5M13 8L8.5 12.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="square"
      />
    </svg>
  );
}

/** Arrow left icon */
export function ArrowLeft({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`shrink-0 ${className}`}
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M13 8H3M3 8L7.5 3.5M3 8L7.5 12.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="square"
      />
    </svg>
  );
}

/** Arrow up icon (Back to top) */
export function ArrowUp({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`shrink-0 ${className}`}
      width="14"
      height="14"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M8 13V3M8 3L3.5 7.5M8 3L12.5 7.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="square"
      />
    </svg>
  );
}

/** Purple plus icon that rotates to X when parent has data-open="true" */
export function PlusIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`f3-plus-icon shrink-0 ${className}`}
      width="11"
      height="11"
      viewBox="0 0 12 12"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M6 1V11M1 6H11"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="square"
      />
    </svg>
  );
}

/** Clutch 5-star orange rating strip */
export function ClutchStars() {
  return (
    <svg
      width="68"
      height="14"
      viewBox="0 0 68 14"
      fill="none"
      aria-label="5 out of 5 stars"
    >
      {[0, 14, 28, 42, 56].map((x) => (
        <path
          key={x}
          transform={`translate(${x}, 1)`}
          d="M6 0L7.76 3.57L11.7 4.14L8.85 6.92L9.52 10.85L6 9L2.48 10.85L3.15 6.92L0.3 4.14L4.24 3.57L6 0Z"
          fill="#f43d06"
        />
      ))}
    </svg>
  );
}

/** Brand wordmark — DELTA X */
export function BrandWordmark({ className = "" }: { className?: string }) {
  return (
    <span
      className={`font-display-wide inline-flex items-center select-none tracking-[-0.04em] ${className}`}
      aria-label="Delta X"
    >
      <span>DELTA</span>
      <span className="ml-[0.18em] inline-flex items-center">
        <span className="inline-block w-[0.55em] h-[0.09em] bg-current mr-[0.16em]" />
        <span>X</span>
      </span>
    </span>
  );
}

/** Intricate isometric wireframe SVG illustrations for the 4 Services cards */
export function ServiceIllustration({ id }: { id: string }) {
  if (id === "websites") {
    return (
      <svg
        viewBox="0 0 220 140"
        fill="none"
        className="w-full h-[140px]"
        aria-hidden="true"
      >
        <g stroke="rgba(255,255,255,0.22)" strokeWidth="1" className="svc-stroke">
          <path d="M24 58L110 18L196 58L110 98L24 58Z" />
          <path d="M24 72L110 112L196 72" />
          <path d="M24 86L110 126L196 86" />
          <path d="M54 44L140 84" className="svc-stroke-accent" stroke="rgba(255,255,255,0.45)" />
          <path d="M84 30L170 70" strokeDasharray="3 3" />
          <rect
            x="76"
            y="40"
            width="68"
            height="36"
            transform="rotate(-25 110 58) skewX(25)"
            className="svc-stroke-accent"
            stroke="rgba(255,255,255,0.55)"
          />
          <circle cx="52" cy="58" r="2.2" fill="#5553e2" stroke="none" />
          <circle cx="110" cy="30" r="2.2" fill="rgba(255,255,255,0.5)" stroke="none" />
        </g>
      </svg>
    );
  }
  if (id === "mobile-apps") {
    return (
      <svg
        viewBox="0 0 220 140"
        fill="none"
        className="w-full h-[140px]"
        aria-hidden="true"
      >
        <g stroke="rgba(255,255,255,0.22)" strokeWidth="1" className="svc-stroke">
          <path d="M74 36L116 16L154 34L112 54L74 36Z" />
          <path d="M74 36V102L112 122V54" />
          <path d="M154 34V100L112 122" />
          <path
            d="M82 44L104 54V108L82 98V44Z"
            className="svc-stroke-accent"
            stroke="rgba(255,255,255,0.5)"
          />
          <path d="M62 56L82 66" strokeDasharray="2 3" />
          <path d="M138 56L164 44" strokeDasharray="2 3" />
          <circle cx="112" cy="112" r="2.2" fill="#5553e2" stroke="none" />
        </g>
      </svg>
    );
  }
  if (id === "platforms") {
    return (
      <svg
        viewBox="0 0 220 140"
        fill="none"
        className="w-full h-[140px]"
        aria-hidden="true"
      >
        <g stroke="rgba(255,255,255,0.22)" strokeWidth="1" className="svc-stroke">
          <path d="M36 92L110 56L184 92L110 128L36 92Z" />
          <path d="M36 72L110 36L184 72L110 108L36 72Z" />
          <path
            d="M36 52L110 16L184 52L110 88L36 52Z"
            className="svc-stroke-accent"
            stroke="rgba(255,255,255,0.55)"
          />
          <path d="M110 16V128" strokeDasharray="3 3" />
          <path d="M36 52V92" />
          <path d="M184 52V92" />
          <circle cx="110" cy="52" r="2.6" fill="#5553e2" stroke="none" />
        </g>
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 220 140"
      fill="none"
      className="w-full h-[140px]"
      aria-hidden="true"
    >
      <g stroke="rgba(255,255,255,0.22)" strokeWidth="1" className="svc-stroke">
        <polygon
          points="110,16 154,42 154,94 110,120 66,94 66,42"
          className="svc-stroke-accent"
          stroke="rgba(255,255,255,0.52)"
        />
        <polygon points="110,36 138,52 138,84 110,100 82,84 82,52" />
        <line x1="110" y1="16" x2="110" y2="120" strokeDasharray="3 3" />
        <line x1="66" y1="42" x2="154" y2="94" strokeDasharray="3 3" />
        <line x1="154" y1="42" x2="66" y2="94" strokeDasharray="3 3" />
        <circle cx="110" cy="68" r="5" stroke="#5553e2" strokeWidth="1.4" />
        <circle cx="110" cy="68" r="2" fill="#5553e2" stroke="none" />
      </g>
    </svg>
  );
}

/** Monochrome crisp white hero award marks matching Format-3 bottom-right strip */
export function HeroAwardIcon({ name }: { name: string }) {
  const key = name.toLowerCase();
  if (key.includes("webby")) {
    return (
      <svg width="14" height="18" viewBox="0 0 14 18" fill="none" aria-label="Webby Awards">
        <path
          d="M2 2.5C5 1.8 9 1.8 12 2.5M2 5.2C5 4.5 9 4.5 12 5.2M2 7.9C5 7.2 9 7.2 12 7.9M2 10.6C5 9.9 9 9.9 12 10.6M2 13.3C5 12.6 9 12.6 12 13.3M2 15.8C5 15.2 9 15.2 12 15.8M11.6 2.2V16"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  if (key.includes("cssda")) {
    return (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-label="CSS Design Awards">
        <path
          d="M9 1.5L13.5 5.2L10.6 7.4L14.2 10.6L9 16.5L4.5 12.8L7.4 10.6L3.8 7.4L9 1.5Z"
          fill="currentColor"
        />
        <path d="M5.5 6.8L12.5 11.2" stroke="#000" strokeWidth="1.2" />
      </svg>
    );
  }
  if (key.includes("awwwards")) {
    return (
      <span
        className="font-sans font-bold text-[16px] leading-none tracking-[-0.06em] select-none"
        aria-label="Awwwards"
      >
        W.
      </span>
    );
  }
  if (key.includes("fwa")) {
    return (
      <svg width="32" height="14" viewBox="0 0 36 14" fill="none" aria-label="FWA">
        <rect x="0.75" y="1.75" width="34.5" height="10.5" rx="3" stroke="currentColor" strokeWidth="1.15" />
        <text
          x="18"
          y="9.7"
          textAnchor="middle"
          fontSize="7.4"
          fontWeight="700"
          letterSpacing="0.06em"
          fill="currentColor"
          fontFamily="var(--font-sans)"
        >
          FWA
        </text>
      </svg>
    );
  }
  // Orpetron emblem
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-label="Orpetron">
      <rect x="2" y="2" width="14" height="14" rx="2.5" stroke="currentColor" strokeWidth="1.2" transform="rotate(45 9 9)" />
      <path d="M9 3.5V14.5M3.5 9H14.5" stroke="currentColor" strokeWidth="1.15" />
      <circle cx="9" cy="9" r="2.2" fill="#000" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

/** Crisp white stylized client logo marks for the hero bottom marquee */
export function ClientLogoMark({ name }: { name: string }) {
  switch (name) {
    case "Euronet":
      return (
        <span className="font-sans font-medium text-[21px] tracking-[-0.04em] leading-none text-white/95">
          euronet
        </span>
      );
    case "Paradigm Health":
      return (
        <span className="inline-flex items-center gap-1.5 leading-none text-white/95">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            <rect x="1" y="1" width="10" height="10" stroke="currentColor" strokeWidth="1.4" />
            <line x1="6" y1="6" x2="6" y2="17" stroke="currentColor" strokeWidth="1.4" />
            <line x1="1" y1="11" x2="11" y2="11" stroke="currentColor" strokeWidth="1.4" />
          </svg>
          <span className="flex flex-col leading-none">
            <span className="text-[14px] font-medium tracking-[0.09em]">PARADIGM</span>
            <span className="text-[7px] tracking-[0.26em] text-white/75 mt-0.5 text-center">
              HEALTH
            </span>
          </span>
        </span>
      );
    case "Alpiq":
      return (
        <span className="font-display-wide text-[21px] tracking-[0.02em] leading-none text-white/95">
          ALPIQ
        </span>
      );
    case "ScottishPower":
      return (
        <span className="inline-flex items-center gap-1.5 text-white/95 leading-none">
          <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path
              d="M10 2C12 5 13 7 13 9.5C13 11.5 11.7 13 10 13C8.3 13 7 11.5 7 9.5C7 7 8 5 10 2Z"
              fill="currentColor"
            />
            <path
              d="M5 7C6 9 6.2 10.6 6.2 12C6.2 13.8 7.8 15 10 15C12.2 15 13.8 13.8 13.8 12C13.8 10.6 14 9 15 7C16.8 9.2 17 11.8 16.2 14C15.2 16.4 12.8 17.5 10 17.5C7.2 17.5 4.8 16.4 3.8 14C3 11.8 3.2 9.2 5 7Z"
              fill="currentColor"
            />
          </svg>
          <span className="font-sans font-semibold text-[16px] tracking-[-0.03em]">
            ScottishPower
          </span>
        </span>
      );
    case "Masdar City":
      return (
        <span className="inline-flex items-center gap-2 text-white/95 leading-none">
          <span className="flex flex-col text-[9px] font-medium tracking-[0.06em] leading-[1.08] text-right">
            <span>MASDAR</span>
            <span>CITY</span>
          </span>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 2" />
            <path d="M10 4A6 6 0 0 1 16 10M10 16A6 6 0 0 1 4 10" stroke="currentColor" strokeWidth="1.3" />
            <circle cx="10" cy="10" r="2.2" fill="currentColor" />
          </svg>
        </span>
      );
    case "Kaizen Gaming":
      return (
        <span className="inline-flex items-center gap-1.5 text-white/95 leading-none">
          <svg width="20" height="12" viewBox="0 0 20 12" fill="none" aria-hidden="true">
            <path d="M1 1L10 6L1 11V1Z" fill="currentColor" />
            <path d="M19 3L10 6L19 9V3Z" fill="currentColor" />
          </svg>
          <span className="flex flex-col leading-none">
            <span className="font-sans font-semibold text-[16px] tracking-[-0.03em]">kaizen</span>
            <span className="text-[7px] tracking-[0.18em] text-white/75 text-right mt-0.5">
              GAMING
            </span>
          </span>
        </span>
      );
    case "Mobeus":
      return (
        <span className="inline-flex items-center gap-1.5 text-white/95 leading-none">
          <svg width="16" height="14" viewBox="0 0 16 14" fill="none" aria-hidden="true">
            <path d="M8 7L2 1.5C0.5 3.5 1 6.5 3.5 7C1 7.5 0.5 10.5 2 12.5L8 7Z" fill="currentColor" />
            <path d="M8 7L14 1.5C15.5 3.5 15 6.5 12.5 7C15 7.5 15.5 10.5 14 12.5L8 7Z" fill="currentColor" />
          </svg>
          <span className="font-sans font-bold text-[17px] tracking-[-0.03em]">mobeus</span>
        </span>
      );
    case "TripleKey":
      return (
        <span className="inline-flex items-center gap-1.5 text-white/95 leading-none">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M2 10L7 5M5 13L13 5M9 13L14 8" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
          <span className="font-sans font-semibold text-[17px] tracking-[-0.03em]">
            TripleKey
          </span>
        </span>
      );
    default:
      return (
        <span className="font-sans font-medium text-[16px] tracking-[-0.025em] leading-none text-white/88">
          {name}
        </span>
      );
  }
}

/** Small minimalist geometric award emblem */
export function AwardMark({ name }: { name: string }) {
  const short = name.slice(0, 2).toUpperCase();
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="shrink-0 opacity-75"
    >
      <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.1" />
      <text
        x="12"
        y="15.5"
        textAnchor="middle"
        fontSize="7"
        fill="currentColor"
        fontFamily="var(--font-sans)"
        fontWeight="500"
      >
        {short}
      </text>
    </svg>
  );
}

/** Country flag mini badge (GB / SK) */
export function CountryFlag({ code }: { code: string }) {
  if (code === "GB") {
    return (
      <svg width="16" height="11" viewBox="0 0 16 11" aria-hidden="true" className="rounded-[2px] shrink-0">
        <rect width="16" height="11" fill="#012169" />
        <path d="M0 0L16 11M16 0L0 11" stroke="#fff" strokeWidth="2.2" />
        <path d="M0 0L16 11M16 0L0 11" stroke="#C8102E" strokeWidth="1.1" />
        <path d="M8 0V11M0 5.5H16" stroke="#fff" strokeWidth="3.2" />
        <path d="M8 0V11M0 5.5H16" stroke="#C8102E" strokeWidth="1.8" />
      </svg>
    );
  }
  return (
    <svg width="16" height="11" viewBox="0 0 16 11" aria-hidden="true" className="rounded-[2px] shrink-0">
      <rect width="16" height="3.66" fill="#fff" />
      <rect y="3.66" width="16" height="3.66" fill="#0B4EA2" />
      <rect y="7.32" width="16" height="3.68" fill="#EE1C25" />
    </svg>
  );
}
