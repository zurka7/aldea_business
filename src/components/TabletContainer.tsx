"use client";

import { Children, type ReactNode, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type Props = {
  children: ReactNode;
  id?: string;
};

export default function TabletContainer({ children, id }: Props) {
  const wrapperRef = useRef<HTMLElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const screenRefs = useRef<HTMLDivElement[]>([]);
  const activeRef = useRef(0);

  const items = Children.toArray(children);
  const N = items.length;

  useEffect(() => {
    if (N === 0) return;
    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: "(min-width: 768px)",
        isReduced: "(prefers-reduced-motion: reduce)",
      },
      (ctx) => {
        const conditions = ctx.conditions as {
          isDesktop: boolean;
          isReduced: boolean;
        };
        if (!conditions.isDesktop) return;

        // Stack screens: first visible, rest waiting below
        gsap.set(screenRefs.current.slice(1), { yPercent: 100 });
        gsap.set(screenRefs.current[0], { yPercent: 0 });

        const activate = (idx: number) => {
          if (idx === activeRef.current) return;
          activeRef.current = idx;
          for (let j = 0; j < N; j++) {
            gsap.to(screenRefs.current[j], {
              yPercent: j < idx ? -100 : j > idx ? 100 : 0,
              duration: conditions.isReduced ? 0.01 : 0.75,
              ease: "expo.inOut",
              overwrite: "auto",
            });
          }
        };

        ScrollTrigger.create({
          trigger: wrapperRef.current,
          start: "top top",
          end: "+=" + N * 100 + "%",
          pin: frameRef.current,
          pinSpacing: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            const raw = self.progress * N;
            const idx = Math.min(N - 1, Math.max(0, Math.floor(raw)));
            activate(idx);
          },
        });
      },
      wrapperRef,
    );

    return () => mm.revert();
  }, [N]);

  return (
    <section
      ref={wrapperRef}
      id={id}
      className="relative w-full bg-cream"
    >
      <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-10 px-6 py-16 md:h-screen md:flex-row md:items-center md:justify-center md:gap-0 md:px-12 md:py-0">
        {/* Mobile: stacked. Desktop: pinned tablet frame. */}
        <div
          ref={frameRef}
          className="relative w-full md:max-w-[960px]"
        >
          <div
            className={[
              "relative w-full",
              // Desktop: tablet frame styling
              "md:aspect-[16/10] md:max-h-[78vh] md:overflow-hidden md:rounded-[24px]",
              "md:border md:border-fog md:bg-white",
              "md:shadow-[0_40px_120px_rgba(30,28,24,0.1)]",
            ].join(" ")}
          >
            {/* Camera notch — desktop only */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-3 z-20 hidden h-[2px] w-[60px] -translate-x-1/2 rounded-full bg-fog md:block"
            />

            <div className="relative w-full md:h-full">
              {items.map((child, i) => (
                <div
                  key={i}
                  ref={(el) => {
                    if (el) screenRefs.current[i] = el;
                  }}
                  className={[
                    "tablet-screen relative w-full",
                    "md:absolute md:inset-0 md:overflow-hidden",
                    // Inner padding: spec says 32–48px
                    "p-6 md:p-10 lg:p-12",
                  ].join(" ")}
                  style={{ willChange: "transform" }}
                >
                  {child}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
