/** Small hand-drawn SVG glyphs. All stroke-based, using currentColor. */

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true as const,
};

export function ApproachGlyph({ index, className }: { index: number; className?: string }) {
  const props = { ...base, viewBox: "0 0 64 64", className };
  switch (index) {
    case 0: // detail: crosshair
      return (
        <svg {...props}>
          <circle cx="32" cy="32" r="11" />
          <circle cx="32" cy="32" r="2" fill="currentColor" />
          <path d="M32 6v14M32 44v14M6 32h14M44 32h14" />
        </svg>
      );
    case 1: // function: square + arrow
      return (
        <svg {...props}>
          <rect x="10" y="10" width="44" height="44" rx="4" />
          <path d="M22 42 42 22M27 22h15v15" />
        </svg>
      );
    case 2: // user: cursor
      return (
        <svg {...props}>
          <path d="M16 10v38l9-8.5 6.5 14 6-2.8-6.5-13.7H45Z" />
        </svg>
      );
    case 3: // technology: nodes
      return (
        <svg {...props}>
          <circle cx="14" cy="46" r="6" />
          <circle cx="32" cy="16" r="6" />
          <circle cx="50" cy="46" r="6" />
          <path d="M17 41l12-20M35 21l12 20M20 47h24" />
        </svg>
      );
    default: // balance: three circles
      return (
        <svg {...props}>
          <circle cx="24" cy="26" r="14" />
          <circle cx="40" cy="26" r="14" />
          <circle cx="32" cy="40" r="14" />
        </svg>
      );
  }
}

export function ServiceGlyph({ index, className }: { index: number; className?: string }) {
  const props = { ...base, strokeWidth: 1.6, viewBox: "0 0 120 120", className };
  switch (index) {
    case 0: // web design: browser wireframe
      return (
        <svg {...props}>
          <rect x="10" y="20" width="100" height="80" rx="6" />
          <path d="M10 40h100" />
          <circle cx="22" cy="30" r="2" fill="currentColor" />
          <circle cx="31" cy="30" r="2" fill="currentColor" />
          <circle cx="40" cy="30" r="2" fill="currentColor" />
          <rect x="22" y="52" width="42" height="36" rx="2" />
          <path d="M74 54h26M74 64h20M74 74h26M74 84h14" />
        </svg>
      );
    case 1: // ui/ux: path + cursor
      return (
        <svg {...props}>
          <circle cx="16" cy="94" r="5" />
          <path className="g-dash" d="M20 90C36 30 62 112 88 44" />
          <g className="g-spin">
            <path d="M88 30v34l8-7.5 6 12.5 5.5-2.5L102 52h11Z" fill="currentColor" />
          </g>
        </svg>
      );
    case 2: // frontend: </>
      return (
        <svg {...props}>
          <path d="M42 36 18 60l24 24M78 36l24 24-24 24" />
          <path className="g-caret" d="M54 82 66 38" />
        </svg>
      );
    case 3: // experiences: concentric
      return (
        <svg {...props}>
          <circle className="g-pulse" cx="60" cy="60" r="10" fill="currentColor" />
          <circle className="g-pulse" cx="60" cy="60" r="24" />
          <circle className="g-pulse" cx="60" cy="60" r="38" />
          <circle className="g-pulse" cx="60" cy="60" r="52" />
        </svg>
      );
    default: // creative: shapes
      return (
        <svg {...props}>
          <g className="g-spin">
            <circle cx="44" cy="46" r="26" />
            <rect x="48" y="30" width="48" height="48" rx="2" />
            <path d="M30 100 62 54l32 46Z" />
          </g>
        </svg>
      );
  }
}
