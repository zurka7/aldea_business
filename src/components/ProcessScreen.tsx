"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import {
  BlueprintCheckIcon,
  CycleArrowsIcon,
  DocumentChartIcon,
  MagnifyingDataIcon,
  PeopleTalkingIcon,
} from "./icons/process";

type Color = "moss" | "heather" | "ocean" | "ember" | "gold";

const COLOR_CLASS: Record<Color, string> = {
  moss: "text-moss",
  heather: "text-heather",
  ocean: "text-ocean",
  ember: "text-ember",
  gold: "text-gold",
};

type Step = {
  Icon: (p: React.SVGProps<SVGSVGElement>) => JSX.Element;
  color: Color;
  title: string;
  desc: string;
  duration: string;
  free: boolean;
};

const STEPS: Step[] = [
  {
    Icon: PeopleTalkingIcon,
    color: "moss",
    title: "Entrevista Estratégica",
    desc:
      "Nos sentamos con tu equipo directivo. Mapeamos tu modelo de negocio, operaciones, objetivos financieros y los puntos de dolor reales que la tecnología puede resolver.",
    duration: "1–2 sesiones",
    free: true,
  },
  {
    Icon: MagnifyingDataIcon,
    color: "heather",
    title: "Investigación Profunda",
    desc:
      "Analizamos tus productos, servicios y posicionamiento. Hacemos benchmark de la tecnología, presencia digital y rendimiento de tu competencia.",
    duration: "1–2 semanas",
    free: true,
  },
  {
    Icon: DocumentChartIcon,
    color: "ocean",
    title: "Informe Estratégico",
    desc:
      "Recibes un análisis completo con hallazgos, oportunidades y una hoja de ruta clara de cómo la tecnología transforma tu negocio.",
    duration: "Entrega en 5–10 días",
    free: true,
  },
  {
    Icon: BlueprintCheckIcon,
    color: "ember",
    title: "Propuesta Personalizada",
    desc:
      "Basándonos en el informe, diseñamos una propuesta tecnológica a medida — desde escenarios simples hasta complejos, con caminos de implementación graduales.",
    duration: "Propuesta + negociación",
    free: false,
  },
  {
    Icon: CycleArrowsIcon,
    color: "gold",
    title: "Acompañamiento Continuo",
    desc:
      "Seguimiento post-entrega, mejoras iterativas y una relación a largo plazo. Tu éxito es nuestro éxito.",
    duration: "Relación continua",
    free: false,
  },
];

export default function ProcessScreen() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const lineRef = useRef<HTMLSpanElement | null>(null);
  const blockRefs = useRef<HTMLLIElement[]>([]);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      gsap.set(lineRef.current, { scaleY: 0, transformOrigin: "top center" });
      gsap.set(blockRefs.current, { autoAlpha: 0, y: 14 });

      const play = () => {
        if (reduced) {
          gsap.set(lineRef.current, { scaleY: 1 });
          gsap.set(blockRefs.current, { autoAlpha: 1, y: 0 });
          return;
        }
        const tl = gsap.timeline({ defaults: { ease: "power2.out" } });
        tl.to(lineRef.current, {
          scaleY: 1,
          duration: 1.2,
          ease: "power2.inOut",
        }).to(
          blockRefs.current,
          { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.13 },
          "-=0.95",
        );
      };

      const node = rootRef.current;
      if (!node) return;

      const io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (e.isIntersecting && e.intersectionRatio > 0.35) {
              play();
              io.disconnect();
              return;
            }
          }
        },
        { threshold: [0, 0.35, 0.6] },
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
          <span className="section-label text-moss">III · El Camino</span>
          <h2
            className="mt-2 font-display text-stone"
            style={{
              fontSize: "clamp(1.6rem, 2.4vw, 2.1rem)",
              fontWeight: 600,
              lineHeight: 1.1,
            }}
          >
            Cinco paradas en el <span className="accent-italic">camino</span>.
          </h2>
        </div>
        <p className="hidden max-w-[280px] font-sans text-[0.78rem] font-light leading-[1.55] text-stone/60 md:block">
          Las tres primeras paradas son gratuitas — porque sin entender no hay
          solución.
        </p>
      </div>

      {/* Path */}
      <div className="relative mt-6 flex-1 min-h-0">
        <span
          ref={lineRef}
          aria-hidden="true"
          className="absolute left-[15px] top-2 bottom-2 w-px bg-fog"
        />

        <ol className="relative flex h-full flex-col justify-between gap-2 pl-10">
          {STEPS.map((s, i) => (
            <li
              key={i}
              ref={(el) => {
                if (el) blockRefs.current[i] = el;
              }}
              className={[
                "relative flex items-start gap-4 py-1.5",
                s.free ? "border-l-[3px] border-moss pl-4 -ml-4" : "pl-0",
              ].join(" ")}
            >
              {/* Branch stub from line to block */}
              <span
                aria-hidden="true"
                className="absolute -left-[26px] top-1/2 h-px w-5 bg-fog"
              />

              <span
                className={[
                  "shrink-0 rounded-md p-1.5 ring-1 ring-fog/70",
                  COLOR_CLASS[s.color],
                ].join(" ")}
                aria-hidden="true"
              >
                <s.Icon width={28} height={28} />
              </span>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-3">
                  <h3
                    className="font-display text-stone"
                    style={{
                      fontSize: "clamp(0.98rem, 1.15vw, 1.1rem)",
                      fontWeight: 600,
                      lineHeight: 1.2,
                    }}
                  >
                    {s.title}
                  </h3>
                  {s.free && (
                    <span className="shrink-0 rounded-full bg-moss/10 px-2 py-0.5 font-mono text-[0.55rem] uppercase tracking-[0.18em] text-moss">
                      <span className="text-moss-glow">✦</span> Gratuito
                    </span>
                  )}
                </div>
                <p
                  className="mt-1 font-sans font-light text-stone/65"
                  style={{
                    fontSize: "clamp(0.72rem, 0.85vw, 0.82rem)",
                    lineHeight: 1.5,
                  }}
                >
                  {s.desc}
                </p>
                <span className="mt-1.5 inline-block font-mono text-[0.55rem] uppercase tracking-[0.22em] text-stone/40">
                  {s.duration}
                </span>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
