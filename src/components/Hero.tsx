"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const HEADLINE_LINES = ["Technology", "with open", "doors"];

const SUBTITLE =
  "Somos una consultora tecnológica gallega que se toma el tiempo de entender tu negocio antes de proponer soluciones. Realizamos un análisis estratégico gratuito de tu empresa, tu mercado y tu competencia — para que cada decisión tecnológica tenga sentido para tu realidad.";

export default function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const imageRef = useRef<HTMLImageElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const taglineRef = useRef<HTMLParagraphElement | null>(null);
  const lineRefs = useRef<HTMLSpanElement[]>([]);
  const subtitleRef = useRef<HTMLParagraphElement | null>(null);
  const ctasRef = useRef<HTMLDivElement | null>(null);
  const scrollIndRef = useRef<HTMLDivElement | null>(null);

  const [ready, setReady] = useState(false);

  useEffect(() => {
    const onLoaded = () => setReady(true);
    window.addEventListener("aldea:loaded", onLoaded);
    const t = window.setTimeout(onLoaded, 5000);
    return () => {
      window.removeEventListener("aldea:loaded", onLoaded);
      window.clearTimeout(t);
    };
  }, []);

  useEffect(() => {
    if (!ready) return;
    gsap.registerPlugin(ScrollTrigger);

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.to(taglineRef.current, { autoAlpha: 1, y: 0, duration: 0.6 })
        .to(
          lineRefs.current,
          { yPercent: 0, duration: 1.0, stagger: 0.1, ease: "power3.out" },
          "-=0.2",
        )
        .to(
          subtitleRef.current,
          { autoAlpha: 1, y: 0, duration: 0.7 },
          "-=0.45",
        )
        .to(
          ctasRef.current,
          { autoAlpha: 1, y: 0, duration: 0.55 },
          "-=0.45",
        )
        .to(
          scrollIndRef.current,
          { autoAlpha: 1, duration: 0.6 },
          "-=0.25",
        );

      if (reduced) return;

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "+=150%",
        pin: true,
        pinSpacing: true,
        scrub: 0.6,
        animation: gsap
          .timeline()
          .to(imageRef.current, { scale: 1.25, ease: "none" }, 0)
          .to(
            contentRef.current,
            { yPercent: -15, autoAlpha: 0, ease: "power2.in" },
            0,
          ),
      });
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, [ready]);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative h-screen w-full overflow-hidden bg-stone"
    >
      <img
        ref={imageRef}
        src="/images/aldea-hero-village.png"
        alt="Aldea galega ao solpor — camiño de pedra entre casas e colinas verdes baixo a luz dourada"
        className="absolute inset-0 h-full w-full select-none object-cover"
        style={{ objectPosition: "center 40%", transform: "scale(1.1)" }}
        draggable={false}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(30,28,24,0.0) 0%, rgba(30,28,24,0.25) 45%, rgba(30,28,24,0.7) 100%)",
        }}
      />

      <div
        ref={contentRef}
        className="relative z-10 mx-auto flex h-full w-full max-w-[1440px] flex-col justify-end px-12 pb-28 max-[899px]:px-6 max-[899px]:pb-20"
      >
        <p
          ref={taglineRef}
          className="font-mono text-[0.68rem] uppercase tracking-[0.3em] text-cream/55"
          style={{ opacity: 0, transform: "translateY(12px)" }}
        >
          Rooted in Galicia. Open to All.
        </p>

        <h1
          aria-label="Technology with open doors"
          className="mt-6 font-display font-medium text-cream"
          style={{
            fontSize: "clamp(3.2rem, 7.5vw, 7rem)",
            lineHeight: 1.05,
            letterSpacing: "-0.01em",
          }}
        >
          {HEADLINE_LINES.map((line, i) => (
            <span
              key={i}
              aria-hidden="true"
              className="block overflow-hidden pb-[0.05em]"
            >
              <span
                ref={(el) => {
                  if (el) lineRefs.current[i] = el;
                }}
                className={
                  i === 2
                    ? "inline-block italic font-normal text-moss-glow"
                    : "inline-block"
                }
                style={{ transform: "translateY(120%)" }}
              >
                {line}
              </span>
            </span>
          ))}
        </h1>

        <p
          ref={subtitleRef}
          className="mt-8 max-w-[520px] font-sans font-light text-cream/70"
          style={{
            fontSize: "clamp(0.95rem, 1.3vw, 1.12rem)",
            lineHeight: 1.75,
            opacity: 0,
            transform: "translateY(16px)",
          }}
        >
          {SUBTITLE}
        </p>

        <div
          ref={ctasRef}
          className="mt-10 flex flex-wrap items-center gap-4 max-[640px]:flex-col max-[640px]:items-stretch"
          style={{ opacity: 0, transform: "translateY(16px)" }}
        >
          <a
            href="#contacto"
            data-cursor="hover"
            className="group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full bg-ember px-7 py-3.5 font-sans text-[0.86rem] font-semibold text-cream transition-transform duration-300 hover:scale-[1.02]"
          >
            <span
              aria-hidden="true"
              className="absolute inset-0 origin-bottom translate-y-full bg-ember-light transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-y-0"
            />
            <span className="relative">Análisis estratégico gratuito</span>
            <span
              aria-hidden="true"
              className="relative inline-block transition-transform duration-300 group-hover:translate-x-[5px]"
            >
              →
            </span>
          </a>
          <a
            href="#proceso"
            data-cursor="hover"
            className="inline-flex items-center justify-center rounded-full border border-cream/40 px-6 py-3.5 font-sans text-[0.86rem] font-medium text-cream transition-colors duration-300 hover:bg-cream/10 hover:border-cream/70"
          >
            Cómo trabajamos
          </a>
        </div>
      </div>

      <div
        ref={scrollIndRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-8 z-10 flex flex-col items-center gap-3 text-cream/55"
        style={{ opacity: 0 }}
      >
        <span className="font-mono text-[0.6rem] uppercase tracking-[0.4em]">
          Scroll
        </span>
        <span className="relative block h-12 w-px overflow-hidden bg-cream/15">
          <span className="hero-scroll-tick absolute inset-x-0 top-0 block h-1/3 bg-cream/70" />
        </span>
      </div>
    </section>
  );
}
