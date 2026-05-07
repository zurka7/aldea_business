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

export function PeopleTalkingIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <circle cx="14" cy="14" r="3.6" />
      <path d="M 7 30 C 7 21 10 19 14 19 C 18 19 21 21 21 30" />
      <circle cx="30" cy="14" r="3.6" />
      <path d="M 23 30 C 23 21 26 19 30 19 C 34 19 37 21 37 30" />
      <path d="M 18 25 L 21 23 L 24 25 L 27 23" strokeDasharray="2 2" opacity="0.7" />
    </svg>
  );
}

export function MagnifyingDataIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <circle cx="18" cy="18" r="9" />
      <line x1="14" y1="20" x2="14" y2="22" />
      <line x1="18" y1="17" x2="18" y2="22" />
      <line x1="22" y1="14" x2="22" y2="22" />
      <line x1="14" y1="22" x2="22" y2="22" />
      <line x1="25.5" y1="25.5" x2="35" y2="35" />
    </svg>
  );
}

export function DocumentChartIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M 11 6 L 28 6 L 35 13 L 35 38 L 11 38 Z" />
      <path d="M 28 6 L 28 13 L 35 13" />
      <line x1="16" y1="32" x2="32" y2="32" />
      <line x1="17" y1="32" x2="17" y2="28" />
      <line x1="22" y1="32" x2="22" y2="24" />
      <line x1="27" y1="32" x2="27" y2="20" />
      <line x1="31" y1="32" x2="31" y2="16" />
    </svg>
  );
}

export function BlueprintCheckIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <rect x="6" y="9" width="32" height="26" rx="1" />
      <line x1="6" y1="15" x2="38" y2="15" />
      <rect x="11" y="19" width="6.5" height="5.5" />
      <rect x="11" y="27" width="6.5" height="5.5" />
      <path d="M 22 22 L 24 24 L 28 20" />
      <path d="M 22 30 L 24 32 L 28 28" />
    </svg>
  );
}

export function CycleArrowsIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M 11 18 A 11 11 0 0 1 32 18" />
      <polyline points="32 12 32 18 26 18" />
      <path d="M 33 26 A 11 11 0 0 1 12 26" />
      <polyline points="12 32 12 26 18 26" />
    </svg>
  );
}
