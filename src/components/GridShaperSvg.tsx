"use client";

import React from "react";

interface GridShaperSvgProps {
  className?: string;
}

/**
 * Bold geometric chamfered "DX" mark (#ebe8e1 on #000000) matching the exact target silhouette.
 * Pure vector paths so strokeDasharray/getTotalLength works accurately on every browser.
 * .gs-d spans x=220..610; .gs-x is centered at x=860 (glides -210px to exact center 650 for zoom).
 */
const D_PATH =
  "M 220 140 L 532 140 L 610 218 L 610 482 L 532 560 L 220 560 Z M 358 242 L 358 458 L 444 458 L 474 428 L 474 272 L 444 242 Z";

const X_PATH =
  "M 660 140 L 792 140 L 860 286 L 928 140 L 1060 140 L 940 350 L 1060 560 L 928 560 L 860 414 L 792 560 L 660 560 L 780 350 Z";

const GridShaperSvg = React.forwardRef<SVGSVGElement, GridShaperSvgProps>(
  function GridShaperSvg({ className = "" }, ref) {
    return (
      <svg
        ref={ref}
        xmlns="http://www.w3.org/2000/svg"
        width="1300"
        height="700"
        viewBox="0 0 1300 700"
        className={`w-[min(88vw,1040px)] h-auto overflow-visible ${className}`}
        preserveAspectRatio="xMidYMid meet"
        aria-label="Delta X bold geometric DX mark"
      >
        <title>DX</title>

        {/* Chamfered bold D */}
        <g className="gs-d">
          <path
            id="d-stroke"
            d={D_PATH}
            fill="none"
            stroke="#ebe8e1"
            strokeWidth="3"
            strokeLinejoin="miter"
          />
          <path
            id="d-fill"
            d={D_PATH}
            fill="#ebe8e1"
            fillRule="evenodd"
            clipRule="evenodd"
          />
        </g>

        {/* Bold geometric X (center at 860, 350 -> glides -210 to 650, 350 and zooms into portal wipe) */}
        <g className="gs-x">
          <path
            id="x-stroke"
            d={X_PATH}
            fill="none"
            stroke="#ebe8e1"
            strokeWidth="3"
            strokeLinejoin="miter"
          />
          <path id="x-fill" d={X_PATH} fill="#ebe8e1" />
        </g>
      </svg>
    );
  }
);

export default GridShaperSvg;
