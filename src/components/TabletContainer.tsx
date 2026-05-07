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

        // Frame starts hidden + slightly raised so the entrance scrub
        // brings it into view DURING the empty cream period after Gate
        // unpins, instead of leaving the user staring at flat color.
        gsap.set(frameRef.current, {
          autoAlpha: 0,
          yPercent: -35,
          scale: 0.94,
        });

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

        // Entrance scrub — frame rises + fades in as the section
        // approaches the viewport. Bridges the 100vh empty cream gap
        // between Gate's pin release and Tablet's pin engagement.
        ScrollTrigger.create({
          trigger: wrapperRef.current,
          start: "top bottom",
          end: "top top",
          scrub: 0.5,
          animation: gsap.to(frameRef.current, {
            autoAlpha: 1,
            yPercent: 0,
            scale: 1,
            ease: "none",
          }),
        });

        // Pin the entire section (mirrors Gate's pin model). pinSpacing
        // wraps the whole <section>, so the next/prev sections cannot
        // composite into the tablet's viewport.
        const EXIT_START = 0.88;
        ScrollTrigger.create({
          trigger: wrapperRef.current,
          start: "top top",
          end: "+=" + N * 100 + "%",
          pin: wrapperRef.current,
          pinSpacing: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            const raw = self.progress * N;
            const idx = Math.min(N - 1, Math.max(0, Math.floor(raw)));
            activate(idx);

            // Exit fade — last 12% of pin dissolves the frame so the
            // last screen doesn't freeze as a final image before the
            // next section appears.
            if (self.progress >= EXIT_START) {
              const t = (self.progress - EXIT_START) / (1 - EXIT_START);
              gsap.set(frameRef.current, {
                autoAlpha: 1 - t,
                yPercent: -t * 14,
                scale: 1 - t * 0.05,
                overwrite: "auto",
              });
            } else {
              gsap.set(frameRef.current, {
                autoAlpha: 1,
                yPercent: 0,
                scale: 1,
                overwrite: "auto",
              });
            }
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
      className="relative isolate w-full overflow-hidden bg-cream md:h-screen"
    >
      <div className="mx-auto flex h-full w-full max-w-[1200px] items-center justify-center px-6 py-16 md:px-12 md:py-0">
        <div
          ref={frameRef}
          className="relative w-full max-w-[960px]"
        >
          <div
            className={[
              "relative w-full",
              "md:aspect-[4/3] md:max-h-[82vh] md:overflow-hidden md:rounded-[24px]",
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
