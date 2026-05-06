"use client";

import { useEffect, useRef, useState } from "react";

const HOVER_SELECTOR =
  'a, button, [role="button"], [data-cursor="hover"], input, textarea, select, label[for]';

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const noHover = window.matchMedia("(hover: none)").matches;
    if (coarse || noHover) return;
    setEnabled(true);
    document.documentElement.setAttribute("data-custom-cursor", "");
    return () => {
      document.documentElement.removeAttribute("data-custom-cursor");
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const dot = dotRef.current;
    if (!dot) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const current = { x: target.x, y: target.y };
    let scale = 1;
    let scaleCurrent = 1;
    let visible = false;
    let raf = 0;

    const apply = () => {
      dot.style.transform = `translate3d(${current.x}px, ${current.y}px, 0) translate(-50%, -50%) scale(${scaleCurrent})`;
    };

    const tick = () => {
      const ease = reduced ? 1 : 0.18;
      current.x += (target.x - current.x) * ease;
      current.y += (target.y - current.y) * ease;
      scaleCurrent += (scale - scaleCurrent) * (reduced ? 1 : 0.22);
      apply();
      raf = requestAnimationFrame(tick);
    };

    const onMove = (e: MouseEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      if (!visible) {
        visible = true;
        dot.style.opacity = "1";
        current.x = target.x;
        current.y = target.y;
        apply();
      }
    };

    const onLeave = () => {
      visible = false;
      dot.style.opacity = "0";
    };

    const onOver = (e: MouseEvent) => {
      const t = e.target as Element | null;
      if (t && t.closest && t.closest(HOVER_SELECTOR)) scale = 3.2;
    };
    const onOut = (e: MouseEvent) => {
      const t = e.target as Element | null;
      if (t && t.closest && t.closest(HOVER_SELECTOR)) scale = 1;
    };

    const onDown = () => {
      scale = scale > 1 ? 2.4 : 0.7;
    };
    const onUp = (e: MouseEvent) => {
      const t = e.target as Element | null;
      scale = t && t.closest && t.closest(HOVER_SELECTOR) ? 3.2 : 1;
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseleave", onLeave);
    window.addEventListener("mouseover", onOver, true);
    window.addEventListener("mouseout", onOut, true);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("mouseover", onOver, true);
      window.removeEventListener("mouseout", onOut, true);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={dotRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[200] h-5 w-5 rounded-full bg-cream opacity-0"
      style={{
        mixBlendMode: "difference",
        willChange: "transform, opacity",
        transition: "opacity 200ms ease",
      }}
    />
  );
}
