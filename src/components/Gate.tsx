"use client";

import { Fragment, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const PARAGRAPH =
  "En las aldeas gallegas no había puertas cerradas. Los niños se criaban en común. La sabiduría se compartía entre vecinos. Hoy traemos esa apertura radical a la tecnología — porque la mejor solución solo nace del entendimiento profundo.";

type Token = { text: string; highlight: boolean };

function tokenize(text: string): Token[] {
  const out: Token[] = [];
  const raw = text.split(/\s+/);
  for (let i = 0; i < raw.length; i++) {
    const w = raw[i];
    const next = raw[i + 1];
    if (
      w.toLowerCase() === "apertura" &&
      next &&
      next.toLowerCase().startsWith("radical")
    ) {
      out.push({ text: w, highlight: true });
      out.push({ text: next, highlight: true });
      i++;
    } else {
      out.push({ text: w, highlight: false });
    }
  }
  return out;
}

const TOKENS = tokenize(PARAGRAPH);

export default function Gate() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const archRef = useRef<SVGPathElement | null>(null);
  const archGroupRef = useRef<SVGSVGElement | null>(null);
  const labelRef = useRef<HTMLSpanElement | null>(null);
  const wordsRef = useRef<HTMLSpanElement[]>([]);
  const contentRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.set(wordsRef.current, {
          autoAlpha: 1,
          y: 0,
          filter: "blur(0px)",
        });
        gsap.set(archRef.current, { strokeDashoffset: 0 });
        return;
      }

      // Arch line draws as the section slides into view
      if (archRef.current) {
        const len = archRef.current.getTotalLength();
        gsap.set(archRef.current, {
          strokeDasharray: len,
          strokeDashoffset: len,
        });
        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: "top bottom",
          end: "top top",
          scrub: true,
          animation: gsap.to(archRef.current, {
            strokeDashoffset: 0,
            ease: "none",
          }),
        });
      }

      // Pinned word-by-word reveal, then a clean exit so the section
      // ends INSIDE its own pin — pin releases into empty cream and
      // the next section enters without visual overlap.
      const tl = gsap
        .timeline()
        .to(wordsRef.current, {
          autoAlpha: 1,
          y: 0,
          filter: "blur(0px)",
          stagger: 0.05,
          duration: 0.5,
          ease: "power2.out",
        })
        // Hold the completed manifesto so it lands before exiting
        .to({}, { duration: 0.55 })
        // Exit: fade entire section content out before pin release
        .to(
          [contentRef.current, archGroupRef.current],
          {
            autoAlpha: 0,
            filter: "blur(4px)",
            duration: 0.5,
            ease: "power2.in",
          },
          ">",
        );

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "+=200%",
        pin: true,
        pinSpacing: true,
        scrub: 0.6,
        animation: tl,
      });

      // Section label fades in once at entry
      gsap.from(labelRef.current, {
        autoAlpha: 0,
        y: 8,
        duration: 0.6,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="filosofia"
      ref={sectionRef}
      className="relative h-screen w-full overflow-hidden bg-cream"
    >
      {/* Romanesque arch frame */}
      <svg
        ref={archGroupRef}
        aria-hidden="true"
        viewBox="0 0 800 620"
        preserveAspectRatio="xMidYMid meet"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[88vh] -translate-x-1/2 -translate-y-1/2 text-moss/20"
      >
        {/* Floor */}
        <line
          x1="80"
          y1="600"
          x2="720"
          y2="600"
          stroke="currentColor"
          strokeWidth="1"
        />
        {/* Column bases */}
        <line
          x1="160"
          y1="600"
          x2="240"
          y2="600"
          stroke="currentColor"
          strokeWidth="2"
        />
        <line
          x1="560"
          y1="600"
          x2="640"
          y2="600"
          stroke="currentColor"
          strokeWidth="2"
        />
        {/* Arch — left column up, semicircle, right column down */}
        <path
          ref={archRef}
          d="M 200 598 L 200 300 A 200 200 0 0 1 600 300 L 600 598"
          stroke="currentColor"
          strokeWidth="1.5"
          fill="none"
        />
        {/* Inner arch line */}
        <path
          d="M 220 598 L 220 305 A 180 180 0 0 1 580 305 L 580 598"
          stroke="currentColor"
          strokeWidth="0.5"
          fill="none"
          opacity="0.6"
        />
      </svg>

      <div
        ref={contentRef}
        className="relative mx-auto flex h-full w-full max-w-[1100px] flex-col items-start justify-between px-12 pb-24 pt-36 max-[899px]:px-6 max-[899px]:pt-28"
      >
        <span ref={labelRef} className="section-label text-moss">
          II · La Puerta
        </span>

        <p
          className="mx-auto max-w-[940px] font-display text-stone"
          style={{
            fontSize: "clamp(1.55rem, 3.4vw, 2.65rem)",
            fontWeight: 400,
            lineHeight: 1.4,
            letterSpacing: "-0.005em",
          }}
        >
          {TOKENS.map((t, i) => (
            <Fragment key={i}>
              <span
                ref={(el) => {
                  if (el) wordsRef.current[i] = el;
                }}
                className={
                  t.highlight
                    ? "inline-block italic font-normal text-moss"
                    : "inline-block"
                }
                style={{
                  opacity: 0,
                  transform: "translateY(20%)",
                  filter: "blur(6px)",
                  willChange: "transform, opacity, filter",
                }}
              >
                {t.text}
              </span>
              {i < TOKENS.length - 1 ? " " : ""}
            </Fragment>
          ))}
        </p>

        <span aria-hidden="true" className="font-mono text-[0.6rem] uppercase tracking-[0.4em] text-stone/40">
          Cruza el umbral
        </span>
      </div>
    </section>
  );
}
