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

export function BrainAgentIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      {/* Brain silhouette */}
      <path d="M 14 22 C 12 22 10 20 10 17 C 10 14 12 12 14 12 C 14 9 17 7 21 8 C 22 6 26 6 27 9 C 30 9 32 11 32 14 C 34 15 35 17 34 20 C 35 22 33 25 31 25 C 31 28 28 30 25 29 C 24 32 19 32 17 30 C 14 30 12 27 14 24 Z" />
      {/* Neural connection dots */}
      <circle cx="18" cy="17" r="1" fill="currentColor" />
      <circle cx="24" cy="14" r="1" fill="currentColor" />
      <circle cx="27" cy="20" r="1" fill="currentColor" />
      <circle cx="20" cy="24" r="1" fill="currentColor" />
      {/* Connection lines */}
      <path d="M 18 17 L 24 14" strokeDasharray="1.5 1.5" opacity="0.6" />
      <path d="M 24 14 L 27 20" strokeDasharray="1.5 1.5" opacity="0.6" />
      <path d="M 27 20 L 20 24" strokeDasharray="1.5 1.5" opacity="0.6" />
      {/* Terminal block */}
      <rect x="15" y="34" width="14" height="4" rx="0.5" />
      <line x1="17" y1="36" x2="20" y2="36" />
    </svg>
  );
}

export function WorkflowNodesIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      {/* Diamond formation of 4 nodes */}
      <circle cx="22" cy="8" r="2.6" />
      <circle cx="36" cy="22" r="2.6" />
      <circle cx="22" cy="36" r="2.6" />
      <circle cx="8" cy="22" r="2.6" />
      {/* Center node */}
      <circle cx="22" cy="22" r="2.2" fill="currentColor" />
      {/* Flow lines */}
      <line x1="22" y1="11" x2="22" y2="20" />
      <line x1="33" y1="22" x2="24" y2="22" />
      <line x1="22" y1="33" x2="22" y2="24" />
      <line x1="11" y1="22" x2="20" y2="22" />
      {/* Diagonal accents */}
      <path d="M 11 11 L 14 14" opacity="0.5" />
      <path d="M 33 11 L 30 14" opacity="0.5" />
      <path d="M 33 33 L 30 30" opacity="0.5" />
      <path d="M 11 33 L 14 30" opacity="0.5" />
    </svg>
  );
}

export function ChainLinksIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      {/* Left chain link */}
      <rect x="6" y="16" width="18" height="12" rx="6" />
      {/* Right chain link, offset */}
      <rect x="20" y="16" width="18" height="12" rx="6" />
      {/* Inner cuts to suggest link openings */}
      <line x1="14" y1="22" x2="20" y2="22" />
      <line x1="24" y1="22" x2="30" y2="22" />
      {/* Ledger ticks below */}
      <line x1="10" y1="34" x2="14" y2="34" opacity="0.5" />
      <line x1="20" y1="34" x2="24" y2="34" opacity="0.5" />
      <line x1="30" y1="34" x2="34" y2="34" opacity="0.5" />
    </svg>
  );
}

export function BrowserCodeIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      {/* Browser window */}
      <rect x="6" y="8" width="32" height="28" rx="2" />
      <line x1="6" y1="14" x2="38" y2="14" />
      {/* Traffic lights */}
      <circle cx="9.5" cy="11" r="0.8" fill="currentColor" />
      <circle cx="12.5" cy="11" r="0.8" fill="currentColor" />
      <circle cx="15.5" cy="11" r="0.8" fill="currentColor" />
      {/* Code brackets */}
      <polyline points="16 22 12 26 16 30" />
      <polyline points="28 22 32 26 28 30" />
      {/* Slash */}
      <line x1="25" y1="20" x2="19" y2="32" />
    </svg>
  );
}

export function GearBoltIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      {/* Gear outer ring */}
      <circle cx="22" cy="22" r="11" />
      {/* Gear teeth */}
      <line x1="22" y1="6" x2="22" y2="11" />
      <line x1="22" y1="33" x2="22" y2="38" />
      <line x1="6" y1="22" x2="11" y2="22" />
      <line x1="33" y1="22" x2="38" y2="22" />
      <line x1="10.5" y1="10.5" x2="14" y2="14" />
      <line x1="30" y1="30" x2="33.5" y2="33.5" />
      <line x1="33.5" y1="10.5" x2="30" y2="14" />
      <line x1="14" y1="30" x2="10.5" y2="33.5" />
      {/* Lightning bolt center */}
      <path
        d="M 24 14 L 18 24 L 22 24 L 20 30 L 26 20 L 22 20 Z"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  );
}

export function DiamondGemIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      {/* Diamond outline */}
      <path d="M 12 16 L 22 6 L 32 16 L 22 38 Z" />
      {/* Top facet line */}
      <line x1="12" y1="16" x2="32" y2="16" />
      {/* Inner facet lines from top corners to bottom point */}
      <line x1="17" y1="11" x2="22" y2="38" opacity="0.65" />
      <line x1="27" y1="11" x2="22" y2="38" opacity="0.65" />
      {/* Top facets */}
      <line x1="17" y1="11" x2="17" y2="16" opacity="0.5" />
      <line x1="27" y1="11" x2="27" y2="16" opacity="0.5" />
    </svg>
  );
}
