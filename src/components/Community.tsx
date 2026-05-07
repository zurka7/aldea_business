"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type Metric = {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
  caption: string;
};

const METRICS: Metric[] = [
  {
    value: 3,
    label: "Pasos gratuitos",
    caption: "antes de cualquier propuesta",
  },
  {
    value: 40,
    prefix: "+",
    label: "Entrevistas",
    caption: "análisis estratégicos entregados",
  },
  {
    value: 7,
    label: "Sectores",
    caption: "donde hemos sembrado",
  },
  {
    value: 100,
    suffix: "%",
    label: "A medida",
    caption: "ninguna propuesta de catálogo",
  },
];

export default function Community() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const numberRefs = useRef<HTMLSpanElement[]>([]);
  const blockRefs = useRef<HTMLLIElement[]>([]);
  const headlineRef = useRef<HTMLHeadingElement | null>(null);
  const labelRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      // Initial states
      gsap.set(blockRefs.current, { autoAlpha: 0, y: 30 });
      gsap.set([labelRef.current, headlineRef.current], { autoAlpha: 0, y: 16 });
      numberRefs.current.forEach((el, i) => {
        if (el) el.textContent = `${METRICS[i].prefix ?? ""}0${METRICS[i].suffix ?? ""}`;
      });

      const play = () => {
        if (reduced) {
          gsap.set(
            [
              labelRef.current,
              headlineRef.current,
              ...blockRefs.current,
            ],
            { autoAlpha: 1, y: 0 },
          );
          numberRefs.current.forEach((el, i) => {
            if (el) {
              const m = METRICS[i];
              el.textContent = `${m.prefix ?? ""}${m.value}${m.suffix ?? ""}`;
            }
          });
          return;
        }

        const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
        tl.to([labelRef.current, headlineRef.current], {
          autoAlpha: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.1,
        }).to(
          blockRefs.current,
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.12,
          },
          "-=0.4",
        );

        // Number tickers — synchronized with their block reveals
        numberRefs.current.forEach((el, i) => {
          if (!el) return;
          const m = METRICS[i];
          const obj = { v: 0 };
          gsap.to(obj, {
            v: m.value,
            duration: 1.4,
            delay: 0.5 + i * 0.12,
            ease: "power3.out",
            onUpdate: () => {
              el.textContent = `${m.prefix ?? ""}${Math.round(obj.v)}${m.suffix ?? ""}`;
            },
          });
        });
      };

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 88%",
        once: true,
        onEnter: play,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="comunidad"
      className="relative isolate w-full overflow-hidden bg-stone py-28 md:py-36"
    >
      {/* Subtle grain */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.04] mix-blend-screen"
      >
        <filter id="community-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.85"
            numOctaves="2"
            stitchTiles="stitch"
          />
          <feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 1 0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#community-grain)" />
      </svg>

      {/* Faint moss glow at top */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[280px] bg-[radial-gradient(ellipse_at_top,_rgba(91,143,93,0.08),_transparent_60%)]"
      />

      <div className="relative mx-auto w-full max-w-[1100px] px-6 md:px-12">
        <div className="flex max-w-[760px] flex-col">
          <span
            ref={labelRef}
            className="font-mono text-[0.65rem] uppercase tracking-[0.4em] text-moss-glow"
          >
            <span className="mr-3 inline-block h-px w-8 align-middle bg-moss-glow/60" />
            VI · La Comunidad
          </span>
          <h2
            ref={headlineRef}
            className="mt-4 font-display text-cream"
            style={{
              fontSize: "clamp(2rem, 4vw, 3.4rem)",
              fontWeight: 500,
              lineHeight: 1.1,
              letterSpacing: "-0.01em",
            }}
          >
            La aldea,{" "}
            <span className="italic font-normal text-moss-glow">en cifras</span>.
          </h2>
        </div>

        <ul
          role="list"
          className="mt-16 grid grid-cols-1 gap-px bg-fog/15 md:mt-20 md:grid-cols-4"
        >
          {METRICS.map((m, i) => (
            <li
              key={i}
              ref={(el) => {
                if (el) blockRefs.current[i] = el;
              }}
              className="bg-stone p-6 md:p-8"
            >
              <span
                ref={(el) => {
                  if (el) numberRefs.current[i] = el;
                }}
                className="block font-display text-cream tabular-nums"
                style={{
                  fontSize: "clamp(3rem, 5.4vw, 4.6rem)",
                  fontWeight: 500,
                  lineHeight: 1,
                  letterSpacing: "-0.02em",
                }}
              >
                {m.prefix ?? ""}0{m.suffix ?? ""}
              </span>
              <span className="mt-4 block font-display text-cream/95" style={{ fontSize: "clamp(1rem, 1.2vw, 1.15rem)", fontWeight: 600 }}>
                {m.label}
              </span>
              <span className="mt-1.5 block font-sans text-[0.78rem] font-light leading-[1.55] text-cream/55">
                {m.caption}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
