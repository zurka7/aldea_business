"use client";

import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";

const LOADED_EVENT = "aldea:loaded";

export default function LoadingScreen() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const logoRef = useRef<HTMLImageElement | null>(null);
  const fillRef = useRef<HTMLSpanElement | null>(null);
  const labelRef = useRef<HTMLParagraphElement | null>(null);
  const [hidden, setHidden] = useState(false);

  useLayoutEffect(() => {
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const finish = () => {
      window.dispatchEvent(new CustomEvent(LOADED_EVENT));
      setHidden(true);
    };

    if (reduced) {
      finish();
      return;
    }

    const ctx = gsap.context(() => {
      gsap.set(rootRef.current, { autoAlpha: 1 });
      gsap.set(logoRef.current, { autoAlpha: 0, scale: 0.96, y: 4 });
      gsap.set(fillRef.current, { scaleX: 0, transformOrigin: "left center" });
      gsap.set(labelRef.current, { autoAlpha: 0, y: 8 });

      const tl = gsap.timeline({
        defaults: { ease: "power2.out" },
        onComplete: finish,
      });

      tl.to(logoRef.current, {
        autoAlpha: 1,
        scale: 1,
        y: 0,
        duration: 0.7,
      })
        .to(labelRef.current, { autoAlpha: 1, y: 0, duration: 0.4 }, "<+0.25")
        .to(
          fillRef.current,
          { scaleX: 1, duration: 1.6, ease: "power2.inOut" },
          "<",
        )
        // Soft shake — subtle horizontal sway in original colors
        .to(
          logoRef.current,
          {
            keyframes: {
              x: [0, -3, 3, -2, 2, -1, 0],
              rotation: [0, -0.6, 0.6, -0.4, 0.4, -0.2, 0],
            },
            duration: 1.1,
            ease: "sine.inOut",
          },
          "<",
        )
        .to(
          [logoRef.current, labelRef.current, fillRef.current],
          { autoAlpha: 0, duration: 0.4, ease: "power1.in" },
          ">+0.15",
        )
        .to(
          rootRef.current,
          {
            yPercent: -100,
            duration: 0.9,
            ease: "expo.inOut",
          },
          ">-0.1",
        );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  if (hidden) return null;

  return (
    <div
      ref={rootRef}
      role="status"
      aria-live="polite"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-stone"
      style={{ opacity: 0 }}
    >
      <div className="flex flex-col items-center gap-8 px-6">
        <img
          ref={logoRef}
          src="/images/aldea-logo.png"
          alt="ALDEA"
          width={80}
          height={80}
          className="h-20 w-auto select-none"
          draggable={false}
        />

        <div
          aria-hidden="true"
          className="relative h-px w-56 overflow-hidden bg-cream/15"
        >
          <span
            ref={fillRef}
            className="absolute inset-0 block bg-ember"
            style={{ transform: "scaleX(0)", transformOrigin: "left center" }}
          />
        </div>

        <p
          ref={labelRef}
          className="font-mono text-[0.65rem] uppercase tracking-[0.4em] text-cream/70"
        >
          Entering the aldea
        </p>
      </div>
    </div>
  );
}
