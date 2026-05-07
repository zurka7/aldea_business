"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import {
  BroadcastIcon,
  ColumnsBuildingIcon,
  GrowthChartIcon,
  HouseKeyIcon,
  OpenBookIcon,
  PodiumIcon,
  ShoppingBagIcon,
} from "./icons/industries";

type Industry = {
  Icon: (p: React.SVGProps<SVGSVGElement>) => JSX.Element;
  label: string;
  hint: string;
};

const INDUSTRIES: Industry[] = [
  { Icon: OpenBookIcon, label: "Educación", hint: "Centros, edtech, formación" },
  {
    Icon: ColumnsBuildingIcon,
    label: "Administración Pública",
    hint: "Ayuntamientos, organismos",
  },
  { Icon: PodiumIcon, label: "Política", hint: "Campañas y comunicación" },
  { Icon: ShoppingBagIcon, label: "Retail", hint: "Tiendas, e-commerce, marca" },
  { Icon: HouseKeyIcon, label: "Inmobiliario", hint: "Agencias y promotoras" },
  { Icon: BroadcastIcon, label: "Comunicación", hint: "Medios y productoras" },
  { Icon: GrowthChartIcon, label: "Marketing", hint: "Agencias y consultoras" },
];

export default function IndustriesScreen() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<HTMLLIElement[]>([]);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      gsap.set(cardRefs.current, { autoAlpha: 0, y: 24 });

      const play = () => {
        if (reduced) {
          gsap.set(cardRefs.current, { autoAlpha: 1, y: 0 });
          return;
        }
        gsap.to(cardRefs.current, {
          autoAlpha: 1,
          y: 0,
          duration: 0.6,
          ease: "expo.out",
          stagger: 0.07,
        });
      };

      const node = rootRef.current;
      if (!node) return;

      const io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (e.isIntersecting && e.intersectionRatio > 0.3) {
              play();
              io.disconnect();
              return;
            }
          }
        },
        { threshold: [0, 0.3, 0.6] },
      );
      io.observe(node);

      return () => io.disconnect();
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="flex h-full w-full flex-col">
      {/* Header */}
      <div className="flex items-end justify-between gap-6">
        <div>
          <span className="section-label text-moss">V · Los Oficios</span>
          <h2
            className="mt-2 font-display text-stone"
            style={{
              fontSize: "clamp(1.6rem, 2.4vw, 2.1rem)",
              fontWeight: 600,
              lineHeight: 1.1,
            }}
          >
            Conocemos <span className="accent-italic">tu sector</span>.
          </h2>
        </div>
        <p className="hidden max-w-[300px] font-sans text-[0.78rem] font-light leading-[1.55] text-stone/60 md:block">
          Trabajamos con PYMEs de mundos distintos. Cada industria tiene sus
          desafíos — y sus oportunidades.
        </p>
      </div>

      {/* Grid: 2 cols on mobile, 4 cols on desktop. 7 items → row 1: 4, row 2: 3 */}
      <ul
        role="list"
        className="mt-6 grid flex-1 min-h-0 grid-cols-2 gap-3 md:grid-cols-4 md:gap-4"
      >
        {INDUSTRIES.map((it, i) => (
          <li
            key={i}
            ref={(el) => {
              if (el) cardRefs.current[i] = el;
            }}
            tabIndex={0}
            className={[
              "group relative flex cursor-default flex-col items-start justify-between",
              "rounded-[12px] border border-fog bg-white",
              "p-3.5 md:p-4",
              "transition-all duration-300 ease-out",
              "hover:-translate-y-[3px] hover:border-moss hover:shadow-[0_18px_40px_rgba(30,28,24,0.06)]",
              "focus:-translate-y-[3px] focus:border-moss focus:outline-none",
            ].join(" ")}
          >
            <span
              className="mb-3 inline-flex h-9 w-9 items-center justify-center text-stone/45 transition-colors duration-300 group-hover:text-moss group-focus:text-moss"
              aria-hidden="true"
            >
              <it.Icon width={32} height={32} />
            </span>

            <div className="flex w-full flex-col">
              <span
                className="font-display text-stone"
                style={{
                  fontSize: "clamp(0.92rem, 1.05vw, 1.05rem)",
                  fontWeight: 600,
                  lineHeight: 1.15,
                }}
              >
                {it.label}
              </span>
              <span
                className="mt-1 font-sans font-light text-stone/55"
                style={{
                  fontSize: "clamp(0.66rem, 0.74vw, 0.72rem)",
                  lineHeight: 1.4,
                }}
              >
                {it.hint}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
