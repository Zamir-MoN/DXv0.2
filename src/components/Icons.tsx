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

/** Crisp monochrome isometric wireframe SVG illustrations matching the Format-3 reference cards */
export function ServiceIllustration({ id }: { id: string }) {
  if (id === "websites") {
    return (
      <svg
        viewBox="0 0 240 200"
        fill="none"
        className="w-[210px] md:w-[230px] h-auto text-white/75 group-hover:text-white transition-colors duration-300"
        aria-hidden="true"
      >
        <g stroke="currentColor" strokeWidth="1.05" strokeLinecap="round" strokeLinejoin="round">
          {/* Isometric dock base */}
          <path d="M24 140L44 128L216 172L194 186Z" />
          <path d="M24 140V148L194 192V186" />
          <path d="M194 192L216 178V172" />
          {/* Browser window back & front extrusion */}
          <path d="M40 44L48 39L202 79L202 162L194 167" strokeOpacity="0.65" />
          <path d="M40 44L194 84V167L40 127Z" fill="#0c0c0c" fillOpacity="0.88" />
          {/* Top bar divider + traffic light dots */}
          <path d="M40 56L194 96" strokeOpacity="0.6" />
          <circle cx="51" cy="53" r="1.6" />
          <circle cx="58" cy="54.8" r="1.6" />
          <circle cx="65" cy="56.6" r="1.6" />
          <path d="M77 57.5L154 77.5" strokeOpacity="0.45" />
          {/* Geometric DX logo mark inside hero pane */}
          <path d="M56 76L72 80V100L56 96Z" strokeOpacity="0.9" />
          <path d="M77 81.5L90 105M90 85L77 101.5" strokeOpacity="0.9" />
          {/* Headline & CTA lines */}
          <path d="M112 88L166 102" strokeOpacity="0.65" />
          <path d="M112 97L154 108" strokeOpacity="0.45" />
          <path d="M112 108L136 114L136 121L112 115Z" strokeOpacity="0.8" />
          {/* 3 feature cards along bottom */}
          <path d="M52 108L89 117.5V134L52 124.5Z" strokeOpacity="0.55" />
          <path d="M97 119.5L134 129V145.5L97 136Z" strokeOpacity="0.55" />
          <path d="M142 131L179 140.5V157L142 147.5Z" strokeOpacity="0.55" />
        </g>
      </svg>
    );
  }
  if (id === "mobile-apps") {
    return (
      <svg
        viewBox="0 0 240 200"
        fill="none"
        className="w-[210px] md:w-[230px] h-auto text-white/75 group-hover:text-white transition-colors duration-300"
        aria-hidden="true"
      >
        <g stroke="currentColor" strokeWidth="1.05" strokeLinecap="round" strokeLinejoin="round">
          {/* Circular dialed turntable pedestal */}
          <ellipse cx="120" cy="156" rx="68" ry="26" />
          <path d="M52 156V165C52 179.4 82.4 191 120 191C157.6 191 188 179.4 188 165V156" />
          <ellipse cx="120" cy="156" rx="46" ry="17" strokeOpacity="0.45" strokeDasharray="3 4" />
          {/* Small radial tick marks on turntable */}
          <path d="M72 146L78 148M162 148L168 146M120 132V137M120 175V180M66 164L72 162M168 162L174 164M92 174L96 170M148 174L144 170" strokeOpacity="0.5" />
          {/* Isometric floating smartphone body */}
          <path d="M90 22L144 38C150 40 154 46 154 53V144C154 150 149 154 143 152L89 136C83 134 79 128 79 121V30C79 24 84 20 90 22Z" fill="#0c0c0c" />
          <path d="M90 22L97 18L151 34C157 36 161 42 161 49V140C161 144 158 148 154 150" strokeOpacity="0.65" />
          {/* Screen frame & Dynamic Island notch */}
          <path d="M86 33L147 51V140L86 122Z" strokeOpacity="0.55" />
          <path d="M108 42L125 47" strokeWidth="2.2" />
          {/* Stacked app UI cards */}
          <path d="M92 53L140 67V88L92 74Z" strokeOpacity="0.7" />
          <path d="M98 61L112 65V73L98 69Z" strokeOpacity="0.55" />
          <path d="M117 67L134 72M117 72L130 76" strokeOpacity="0.45" />
          <path d="M92 80L140 94V109L92 95Z" strokeOpacity="0.55" />
          <path d="M92 101L140 115V129L92 115Z" strokeOpacity="0.55" />
          {/* Bottom tab dots */}
          <circle cx="101" cy="126" r="1.5" />
          <circle cx="116" cy="130.5" r="1.5" />
          <circle cx="131" cy="135" r="1.5" />
        </g>
      </svg>
    );
  }
  if (id === "platforms") {
    return (
      <svg
        viewBox="0 0 240 200"
        fill="none"
        className="w-[210px] md:w-[230px] h-auto text-white/75 group-hover:text-white transition-colors duration-300"
        aria-hidden="true"
      >
        <g stroke="currentColor" strokeWidth="1.05" strokeLinecap="round" strokeLinejoin="round">
          {/* Isometric rounded diamond platform deck */}
          <path d="M120 42L216 98L120 158L24 98Z" />
          <path d="M24 98V108L120 168L216 108V98" />
          {/* Connector lines on deck */}
          <path d="M120 102L74 128M120 102L168 124M120 102L122 68M120 102L72 86" strokeDasharray="3 3" strokeOpacity="0.55" />
          {/* Database cylinder (back center) */}
          <ellipse cx="122" cy="54" rx="14" ry="6" fill="#0c0c0c" />
          <path d="M108 54V72C108 75.3 114.3 78 122 78C129.7 78 136 75.3 136 72V54" />
          <path d="M108 63C108 66.3 114.3 69 122 69C129.7 69 136 66.3 136 63" strokeOpacity="0.55" />
          {/* Central cube hub with mini DX */}
          <path d="M120 74L146 89L120 104L94 89Z" fill="#0c0c0c" />
          <path d="M94 89V118L120 133V104" fill="#0c0c0c" />
          <path d="M146 89V118L120 133" fill="#0c0c0c" />
          <path d="M104 103L112 108V118L104 113Z" strokeOpacity="0.85" />
          {/* Right server rack tower */}
          <path d="M168 72L186 82L168 92L150 82Z" fill="#0c0c0c" />
          <path d="M150 82V122L168 132V92" fill="#0c0c0c" />
          <path d="M186 82V122L168 132" fill="#0c0c0c" />
          <path d="M155 96L164 101M155 104L164 109M155 112L164 117" strokeOpacity="0.55" />
          {/* Left line-chart display panel */}
          <path d="M40 82L78 66L78 100L40 116Z" fill="#0c0c0c" />
          <path d="M46 105L54 96L61 98L72 82" strokeOpacity="0.85" />
          <circle cx="54" cy="96" r="1.4" fill="currentColor" stroke="none" />
          <circle cx="72" cy="82" r="1.4" fill="currentColor" stroke="none" />
          {/* Front stacked layers node */}
          <path d="M120 130L142 142L120 154L98 142Z" fill="#0c0c0c" />
          <path d="M98 142V148L120 160L142 148V142" />
        </g>
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 240 200"
      fill="none"
      className="w-[210px] md:w-[230px] h-auto text-white/75 group-hover:text-white transition-colors duration-300"
      aria-hidden="true"
    >
      <g stroke="currentColor" strokeWidth="1.05" strokeLinecap="round" strokeLinejoin="round">
        {/* Isometric conveyor belt track */}
        <path d="M30 112L178 158C190 162 204 156 206 146C208 136 198 128 186 124L52 82C40 78 28 84 26 94C24 103 24 109 30 112Z" />
        <path d="M26 98V110C26 116 32 121 40 124L178 168C190 172 206 165 206 154V146" />
        {/* Input dashed cubes rolling in */}
        <path d="M48 92L66 86L82 94L64 100Z" strokeDasharray="3 3" strokeOpacity="0.55" />
        <path d="M64 100V112M48 92V104L64 112L82 106V94" strokeDasharray="3 3" strokeOpacity="0.45" />
        {/* Central AI processor box */}
        <path d="M108 54L142 66L114 82L80 70Z" fill="#0c0c0c" />
        <path d="M80 70V126L114 140V82" fill="#0c0c0c" />
        <path d="M142 66V122L114 140" fill="#0c0c0c" />
        {/* Conveyor archway tunnel exit */}
        <path d="M122 106L134 99V126L122 133Z" strokeOpacity="0.5" />
        {/* Signature 4-point AI sparkle star on front face */}
        <path
          d="M97 92C98 100 101 103 108 104C101 105 98 108 97 116C96 108 93 105 86 104C93 103 96 100 97 92Z"
          strokeOpacity="0.95"
        />
        {/* Output crisp DX tiles emerging */}
        <path d="M138 118L158 111L176 118L156 126Z" fill="#0c0c0c" />
        <path d="M138 118V132L156 140V126" fill="#0c0c0c" />
        <path d="M176 118V132L156 140" fill="#0c0c0c" />
        <path d="M150 124L159 120M150 120L159 124" strokeOpacity="0.7" />
        {/* Rollers detail along lower rail */}
        <circle cx="52" cy="122" r="2" strokeOpacity="0.45" />
        <circle cx="78" cy="130" r="2" strokeOpacity="0.45" />
        <circle cx="152" cy="154" r="2" strokeOpacity="0.45" />
        <circle cx="180" cy="160" r="2" strokeOpacity="0.45" />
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
