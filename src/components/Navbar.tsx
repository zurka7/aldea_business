"use client";

import { useEffect, useState } from "react";

const LINKS = [
  { href: "#filosofia", label: "Filosofía" },
  { href: "#aldea-tablet", label: "Proceso" },
  { href: "#comunidad", label: "Comunidad" },
  { href: "#invitacion", label: "Contacto" },
];

const SCROLL_THRESHOLD = 80;

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY >= SCROLL_THRESHOLD);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const reveal = () => setRevealed(true);
    window.addEventListener("aldea:loaded", reveal);
    // Safety net: reveal after the loading screen's max duration
    const t = window.setTimeout(reveal, 5000);
    return () => {
      window.removeEventListener("aldea:loaded", reveal);
      window.clearTimeout(t);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const overHero = !scrolled;

  return (
    <>
      <header
        data-state={scrolled ? "scrolled" : "hero"}
        className={[
          "fixed inset-x-0 top-0 z-[200]",
          "transition-[opacity,padding,background-color,border-color,backdrop-filter] duration-500",
          revealed ? "opacity-100" : "opacity-0",
          scrolled
            ? "bg-cream/[0.92] backdrop-blur-2xl border-b border-fog/50 py-4"
            : "bg-transparent py-6 mix-blend-difference",
        ].join(" ")}
      >
        <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between px-12 max-[899px]:px-6">
          <a
            href="#top"
            aria-label="ALDEA — inicio"
            data-cursor="hover"
            className="flex items-center"
          >
            <img
              src="/images/aldea-logo.png"
              alt="ALDEA"
              width={140}
              height={36}
              className="h-9 w-auto select-none"
              style={overHero ? { filter: "brightness(0) invert(1)" } : undefined}
              draggable={false}
            />
          </a>

          {/* Desktop nav */}
          <nav className="flex items-center gap-10 max-[899px]:hidden">
            <ul className="flex items-center gap-8">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    data-cursor="hover"
                    className={[
                      "nav-link relative font-sans text-[0.86rem] tracking-[0.01em] transition-colors duration-300",
                      overHero ? "text-cream" : "text-stone",
                    ].join(" ")}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>

            <a
              href="#invitacion"
              data-cursor="hover"
              className={[
                "group relative inline-flex items-center overflow-hidden rounded-full border px-5 py-2 font-sans text-[0.86rem] font-medium transition-colors duration-300",
                overHero
                  ? "border-cream/30 text-cream hover:text-stone"
                  : "border-moss text-moss hover:text-cream",
              ].join(" ")}
            >
              <span
                aria-hidden="true"
                className={[
                  "absolute inset-0 origin-bottom translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-y-0",
                  overHero ? "bg-cream" : "bg-moss",
                ].join(" ")}
              />
              <span className="relative">Hablemos</span>
            </a>
          </nav>

          {/* Mobile hamburger */}
          <button
            type="button"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
            data-cursor="hover"
            className={[
              "relative hidden h-6 w-6 items-center justify-center max-[899px]:flex",
              overHero ? "text-cream" : "text-stone",
            ].join(" ")}
          >
            <span
              className={[
                "absolute h-[2px] w-6 bg-current transition-transform duration-300",
                open ? "rotate-45" : "-translate-y-[6px]",
              ].join(" ")}
            />
            <span
              className={[
                "absolute h-[2px] w-6 bg-current transition-opacity duration-200",
                open ? "opacity-0" : "opacity-100",
              ].join(" ")}
            />
            <span
              className={[
                "absolute h-[2px] w-6 bg-current transition-transform duration-300",
                open ? "-rotate-45" : "translate-y-[6px]",
              ].join(" ")}
            />
          </button>
        </div>
      </header>

      {/* Mobile full-screen menu */}
      <div
        aria-hidden={!open}
        className={[
          "fixed inset-0 z-[195] flex flex-col items-center justify-center gap-10 bg-stone px-6 text-cream transition-opacity duration-500",
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0",
        ].join(" ")}
      >
        <ul className="flex flex-col items-center gap-8">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                data-cursor="hover"
                className="font-display text-4xl text-cream transition-colors hover:text-moss-glow"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#invitacion"
          onClick={() => setOpen(false)}
          data-cursor="hover"
          className="mt-4 inline-flex items-center rounded-full border border-cream/40 px-8 py-3 font-sans text-base text-cream transition-colors hover:bg-cream hover:text-stone"
        >
          Hablemos
        </a>
      </div>
    </>
  );
}
