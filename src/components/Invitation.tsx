"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Invitation() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const archRef = useRef<SVGPathElement | null>(null);
  const labelRef = useRef<HTMLSpanElement | null>(null);
  const headlineRef = useRef<HTMLHeadingElement | null>(null);
  const subRef = useRef<HTMLParagraphElement | null>(null);
  const ctaRef = useRef<HTMLAnchorElement | null>(null);
  const hintRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      const targets = [
        labelRef.current,
        headlineRef.current,
        subRef.current,
        ctaRef.current,
        hintRef.current,
      ];

      gsap.set(targets, { autoAlpha: 0, y: 24 });

      if (archRef.current) {
        const len = archRef.current.getTotalLength();
        gsap.set(archRef.current, {
          strokeDasharray: len,
          strokeDashoffset: len,
        });
      }

      const play = () => {
        if (reduced) {
          gsap.set(targets, { autoAlpha: 1, y: 0 });
          if (archRef.current) gsap.set(archRef.current, { strokeDashoffset: 0 });
          return;
        }
        const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
        if (archRef.current) {
          tl.to(archRef.current, {
            strokeDashoffset: 0,
            duration: 1.6,
            ease: "power2.inOut",
          });
        }
        tl.to(
          targets,
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.85,
            stagger: 0.11,
          },
          "-=1.15",
        );
      };

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 82%",
        once: true,
        onEnter: play,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="invitacion"
      className="relative isolate w-full overflow-hidden bg-cream py-32 md:py-44"
    >
      {/* Soft ember glow behind the door */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[480px] w-[840px] max-w-full -translate-x-1/2 -translate-y-[55%] bg-[radial-gradient(ellipse_at_center,_rgba(196,115,79,0.10),_transparent_65%)]"
      />

      {/* Romanesque arch behind the content — the open door */}
      <svg
        aria-hidden="true"
        viewBox="0 0 600 380"
        preserveAspectRatio="xMidYMid meet"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[460px] -translate-x-1/2 -translate-y-[58%] text-moss/15"
      >
        <line
          x1="60"
          y1="370"
          x2="540"
          y2="370"
          stroke="currentColor"
          strokeWidth="0.8"
        />
        <line
          x1="140"
          y1="370"
          x2="180"
          y2="370"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <line
          x1="420"
          y1="370"
          x2="460"
          y2="370"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <path
          ref={archRef}
          d="M 160 368 L 160 220 A 140 140 0 0 1 440 220 L 440 368"
          stroke="currentColor"
          strokeWidth="1.4"
          fill="none"
        />
        <path
          d="M 178 368 L 178 224 A 122 122 0 0 1 422 224 L 422 368"
          stroke="currentColor"
          strokeWidth="0.5"
          fill="none"
          opacity="0.55"
        />
      </svg>

      <div className="relative mx-auto flex max-w-[820px] flex-col items-center px-6 text-center md:px-12">
        <span ref={labelRef} className="section-label text-moss">
          VII · La Invitación
        </span>

        <h2
          ref={headlineRef}
          className="mt-6 font-display text-stone"
          style={{
            fontSize: "clamp(2.2rem, 4.6vw, 3.8rem)",
            fontWeight: 500,
            lineHeight: 1.05,
            letterSpacing: "-0.01em",
          }}
        >
          La <span className="accent-italic">puerta</span> sigue abierta.
        </h2>

        <p
          ref={subRef}
          className="mt-6 max-w-[580px] font-sans font-light leading-[1.7] text-stone/70"
          style={{ fontSize: "clamp(0.95rem, 1.1vw, 1.05rem)" }}
        >
          Tres pasos gratuitos antes de cualquier propuesta. Sin contratos, sin
          compromiso — solo una conversación honesta sobre tu negocio.
        </p>

        <a
          ref={ctaRef}
          href="#contacto"
          className="group relative mt-12 inline-flex items-center justify-center gap-3 overflow-hidden rounded-full bg-ember px-8 py-4 font-sans font-semibold text-cream shadow-[0_18px_40px_rgba(196,115,79,0.18)] transition-transform duration-500 hover:scale-[1.02]"
          style={{
            fontSize: "clamp(0.85rem, 0.95vw, 0.95rem)",
            transitionTimingFunction: "var(--ease-out-soft)",
            letterSpacing: "0.02em",
          }}
        >
          {/* Hover fill from bottom */}
          <span
            aria-hidden="true"
            className="absolute inset-0 translate-y-full bg-ember-light transition-transform duration-500 group-hover:translate-y-0"
            style={{ transitionTimingFunction: "var(--ease-out-soft)" }}
          />
          <span className="relative z-10">Reservar entrevista gratis</span>
          <span
            className="relative z-10 inline-block transition-transform duration-300 group-hover:translate-x-[5px]"
            aria-hidden="true"
            style={{ transitionTimingFunction: "var(--ease-out-soft)" }}
          >
            →
          </span>
        </a>

        <span
          ref={hintRef}
          className="mt-6 font-mono text-[0.6rem] uppercase tracking-[0.4em] text-stone/45"
        >
          Cruza el umbral
        </span>
      </div>
    </section>
  );
}
