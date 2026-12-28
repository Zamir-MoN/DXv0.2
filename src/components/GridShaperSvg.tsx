"use client";

import React from "react";

interface GridShaperSvgProps {
  className?: string;
}

/**
 * User-supplied flat "Grid Shaper 13x7" DX mark SVG (#ebe8e1 on #000000).
 * Split into separate .gs-d (D) and .gs-x (X) groups so D can fade out gracefully
 * while X glides to the exact viewport center (950 -> 650) and zooms into a portal reveal.
 */
const D_PATH =
  "M500 150A50 50 0 0 0 550 200A50 50 0 0 1 600 250L600 450A50 50 0 0 1 550 500A50 50 0 0 0 500 550A50 50 0 0 1 450 600L150 600A50 50 0 0 1 100 550L100 150A50 50 0 0 1 150 100L450 100A50 50 0 0 1 500 150ZM200 250L200 450A50 50 0 0 0 250 500L450 500A50 50 0 0 0 500 450L500 250A50 50 0 0 0 450 200L250 200A50 50 0 0 0 200 250Z";

const X_PATH =
  "M800 150A50 50 0 0 0 850 200A50 50 0 0 1 900 250A50 50 0 0 0 950 300A50 50 0 0 0 1000 250A50 50 0 0 1 1050 200A50 50 0 0 0 1100 150A50 50 0 0 1 1150 100A50 50 0 0 1 1200 150A50 50 0 0 1 1150 200A50 50 0 0 0 1100 250A50 50 0 0 1 1050 300A50 50 0 0 0 1000 350A50 50 0 0 0 1050 400A50 50 0 0 1 1100 450A50 50 0 0 0 1150 500A50 50 0 0 1 1200 550A50 50 0 0 1 1150 600A50 50 0 0 1 1100 550A50 50 0 0 0 1050 500A50 50 0 0 1 1000 450A50 50 0 0 0 950 400A50 50 0 0 0 900 450A50 50 0 0 1 850 500A50 50 0 0 0 800 550A50 50 0 0 1 750 600A50 50 0 0 1 700 550A50 50 0 0 1 750 500A50 50 0 0 0 800 450A50 50 0 0 1 850 400A50 50 0 0 0 900 350A50 50 0 0 0 850 300A50 50 0 0 1 800 250A50 50 0 0 0 750 200A50 50 0 0 1 700 150A50 50 0 0 1 750 100A50 50 0 0 1 800 150Z";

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
        aria-label="Grid Shaper 13x7 Delta X mark"
      >
        <title>Grid Shaper 13x7</title>

        {/* D mark */}
        <g className="gs-d">
          <path
            id="d-stroke"
            d={D_PATH}
            fill="none"
            stroke="#ebe8e1"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path id="d-fill" d={D_PATH} fill="#ebe8e1" />
        </g>

        {/* X mark (center at 950, 350 -> glides -300 to 650, 350 and zooms into portal wipe) */}
        <g className="gs-x">
          <path
            id="x-stroke"
            d={X_PATH}
            fill="none"
            stroke="#ebe8e1"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path id="x-fill" d={X_PATH} fill="#ebe8e1" />
        </g>
      </svg>
    );
  }
);

export default GridShaperSvg;
