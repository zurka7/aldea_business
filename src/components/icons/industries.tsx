import type { SVGProps } from "react";

const base = {
  viewBox: "0 0 44 44",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.3,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  width: 44,
  height: 44,
  "aria-hidden": true,
} satisfies Partial<SVGProps<SVGSVGElement>>;

export function OpenBookIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M 6 12 L 22 16 L 38 12 L 38 34 L 22 38 L 6 34 Z" />
      <line x1="22" y1="16" x2="22" y2="38" />
      <line x1="10" y1="17" x2="19" y2="19" />
      <line x1="10" y1="22" x2="19" y2="24" />
      <line x1="10" y1="27" x2="19" y2="29" />
      <line x1="25" y1="19" x2="34" y2="17" />
      <line x1="25" y1="24" x2="34" y2="22" />
      <line x1="25" y1="29" x2="34" y2="27" />
    </svg>
  );
}

export function ColumnsBuildingIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <line x1="6" y1="38" x2="38" y2="38" />
      <path d="M 8 17 L 22 8 L 36 17" />
      <line x1="7" y1="17" x2="37" y2="17" />
      <line x1="11" y1="20" x2="11" y2="36" />
      <line x1="17" y1="20" x2="17" y2="36" />
      <line x1="22" y1="20" x2="22" y2="36" />
      <line x1="27" y1="20" x2="27" y2="36" />
      <line x1="33" y1="20" x2="33" y2="36" />
      <line x1="7" y1="36" x2="37" y2="36" />
    </svg>
  );
}

export function PodiumIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      {/* Mic */}
      <rect x="20.5" y="6" width="3" height="6" rx="1.5" />
      <line x1="22" y1="12" x2="22" y2="17" />
      <line x1="18" y1="17" x2="26" y2="17" />
      {/* Podium */}
      <path d="M 14 19 L 30 19 L 32 35 L 12 35 Z" />
      <line x1="13" y1="27" x2="31" y2="27" />
      {/* Base */}
      <line x1="9" y1="38" x2="35" y2="38" />
    </svg>
  );
}

export function ShoppingBagIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M 10 14 L 11 36 L 33 36 L 34 14 Z" />
      <path d="M 16 14 C 16 10 18 7 22 7 C 26 7 28 10 28 14" />
      <line x1="16" y1="20" x2="16" y2="22" />
      <line x1="28" y1="20" x2="28" y2="22" />
    </svg>
  );
}

export function HouseKeyIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      {/* Roof */}
      <path d="M 6 22 L 22 9 L 38 22" />
      {/* Walls */}
      <line x1="10" y1="20" x2="10" y2="36" />
      <line x1="34" y1="20" x2="34" y2="36" />
      <line x1="10" y1="36" x2="34" y2="36" />
      {/* Door */}
      <rect x="19" y="26" width="6" height="10" />
      {/* Key dot */}
      <circle cx="24" cy="31" r="0.7" fill="currentColor" />
    </svg>
  );
}

export function BroadcastIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      {/* Tower */}
      <line x1="22" y1="22" x2="22" y2="38" />
      <line x1="22" y1="22" x2="14" y2="36" />
      <line x1="22" y1="22" x2="30" y2="36" />
      <line x1="17" y1="30" x2="27" y2="30" />
      {/* Top dot */}
      <circle cx="22" cy="20" r="1.6" fill="currentColor" />
      {/* Signal waves */}
      <path d="M 14 16 C 16 13 28 13 30 16" />
      <path d="M 10 12 C 14 7 30 7 34 12" />
    </svg>
  );
}

export function GrowthChartIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      {/* Axes */}
      <line x1="8" y1="36" x2="38" y2="36" />
      <line x1="8" y1="36" x2="8" y2="8" />
      {/* Trend line */}
      <polyline points="12 30 18 24 22 27 28 17 34 11" />
      {/* Arrow head */}
      <polyline points="30 11 34 11 34 15" />
      {/* Subtle dots at points */}
      <circle cx="18" cy="24" r="0.9" fill="currentColor" />
      <circle cx="22" cy="27" r="0.9" fill="currentColor" />
      <circle cx="28" cy="17" r="0.9" fill="currentColor" />
    </svg>
  );
}
