"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import {
  BrainAgentIcon,
  BrowserCodeIcon,
  ChainLinksIcon,
  DiamondGemIcon,
  GearBoltIcon,
  WorkflowNodesIcon,
} from "./icons/services";

type Color = "moss" | "heather" | "ocean" | "ember" | "gold";

const COLOR: Record<Color, { text: string; bar: string }> = {
  moss: { text: "text-moss", bar: "bg-moss" },
  heather: { text: "text-heather", bar: "bg-heather" },
  ocean: { text: "text-ocean", bar: "bg-ocean" },
  ember: { text: "text-ember", bar: "bg-ember" },
  gold: { text: "text-gold", bar: "bg-gold" },
};

type Service = {
  Icon: (p: React.SVGProps<SVGSVGElement>) => JSX.Element;
  color: Color;
  title: string;
  desc: string;
};

const SERVICES: Service[] = [
  {
    Icon: BrainAgentIcon,
    color: "moss",
    title: "Agentes IA & Chatbots",
    desc:
      "Asistentes inteligentes que automatizan atención, ventas y soporte interno con voz propia.",
  },
  {
    Icon: WorkflowNodesIcon,
    color: "moss",
    title: "Flujos con IA",
    desc:
      "Procesos que piensan: cadenas de decisión que conectan tus herramientas y eliminan el trabajo manual.",
  },
  {
    Icon: ChainLinksIcon,
    color: "heather",
    title: "Soluciones Blockchain",
    desc:
      "Trazabilidad, contratos inteligentes y tokenización al servicio de la confianza.",
  },
  {
    Icon: BrowserCodeIcon,
    color: "ocean",
    title: "Webs & Aplicaciones",
    desc:
      "Plataformas a medida — desde landings hasta sistemas de gestión completos.",
  },
  {
    Icon: GearBoltIcon,
    color: "ember",
    title: "Automatizaciones",
    desc:
      "Conectamos sistemas que no se hablaban. Menos clics, más tiempo para lo que importa.",
  },
  {
    Icon: DiamondGemIcon,
    color: "gold",
    title: "Soluciones a Medida",
    desc:
      "Cuando lo estándar no alcanza: arquitecturas únicas para problemas únicos.",
  },
];

export default function ServicesScreen() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<HTMLElement[]>([]);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      gsap.set(cardRefs.current, { autoAlpha: 0, y: 50 });

      const play = () => {
        if (reduced) {
          gsap.set(cardRefs.current, { autoAlpha: 1, y: 0 });
          return;
        }
        gsap.to(cardRefs.current, {
          autoAlpha: 1,
          y: 0,
          duration: 0.7,
          ease: "expo.out",
          stagger: 0.08,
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
          <span className="section-label text-moss">IV · La Plaza</span>
          <h2
            className="mt-2 font-display text-stone"
            style={{
              fontSize: "clamp(1.6rem, 2.4vw, 2.1rem)",
              fontWeight: 600,
              lineHeight: 1.1,
            }}
          >
            Seis oficios reunidos en la{" "}
            <span className="accent-italic">plaza</span>.
          </h2>
        </div>
        <p className="hidden max-w-[260px] font-sans text-[0.78rem] font-light leading-[1.55] text-stone/60 md:block">
          Cada solución la entrega un equipo especializado — sin intermediarios,
          sin reventa.
        </p>
      </div>

      {/* Grid: 3×2, gap-px on bg-fog so the gap IS the border */}
      <div className="mt-5 flex-1 min-h-0">
        <div className="grid h-full grid-cols-1 gap-px overflow-hidden rounded-[20px] border border-fog bg-fog md:grid-cols-3">
          {SERVICES.map((s, i) => {
            const c = COLOR[s.color];
            return (
              <article
                key={i}
                ref={(el) => {
                  if (el) cardRefs.current[i] = el;
                }}
                className="group relative flex flex-col bg-white p-5 transition-colors duration-300 hover:bg-cream md:p-6"
              >
                <span
                  className={[
                    "service-icon inline-flex h-9 w-9 items-center justify-center transition-transform duration-500 group-hover:-translate-y-[3px] group-hover:scale-[1.06]",
                    c.text,
                  ].join(" ")}
                  style={{ transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)" }}
                  aria-hidden="true"
                >
                  <s.Icon width={36} height={36} />
                </span>

                <h3
                  className="mt-3 font-display text-stone"
                  style={{
                    fontSize: "clamp(1rem, 1.2vw, 1.15rem)",
                    fontWeight: 600,
                    lineHeight: 1.2,
                  }}
                >
                  {s.title}
                </h3>

                <p
                  className="mt-1.5 font-sans font-light text-stone/65"
                  style={{
                    fontSize: "clamp(0.7rem, 0.82vw, 0.8rem)",
                    lineHeight: 1.5,
                  }}
                >
                  {s.desc}
                </p>

                <span
                  className={[
                    "mt-auto pt-3 font-mono text-[0.6rem] uppercase tracking-[0.22em] opacity-0 translate-y-1.5 transition-all duration-300",
                    "group-hover:opacity-100 group-hover:translate-y-0",
                    c.text,
                  ].join(" ")}
                  aria-hidden="true"
                >
                  Explorar →
                </span>

                {/* Color bar bottom */}
                <span
                  aria-hidden="true"
                  className={[
                    "absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100",
                    c.bar,
                  ].join(" ")}
                  style={{ transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)" }}
                />
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
