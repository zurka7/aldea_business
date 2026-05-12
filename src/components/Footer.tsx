"use client";

import type { SVGProps } from "react";

const NAV_LINKS = [
  { href: "#filosofia", label: "Filosofía" },
  { href: "#aldea-tablet", label: "Proceso" },
  { href: "#comunidad", label: "Comunidad" },
  { href: "#invitacion", label: "Contacto" },
];

const WHATSAPP_HREF = "https://wa.me/34600000000";
const EMAIL_HREF = "mailto:hola@aldea.tech";
const LINKEDIN_HREF = "https://www.linkedin.com/company/aldea-tech";

function WhatsAppIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.4}
      strokeLinecap="round"
      strokeLinejoin="round"
      width={20}
      height={20}
      aria-hidden="true"
      {...props}
    >
      <path d="M3.5 20.5 L 4.9 16.4 C 4 15 3.5 13.3 3.5 11.5 C 3.5 7 7.3 3.5 12 3.5 C 16.7 3.5 20.5 7 20.5 11.5 C 20.5 16 16.7 19.5 12 19.5 C 10.5 19.5 9 19.1 7.8 18.5 L 3.5 20.5 Z" />
      <path d="M 9 8.5 C 8.5 8.5 8 9 8 9.8 C 8 12 10.2 14.2 12.4 14.2 C 13 14.2 13.5 13.8 13.5 13.2 L 12.6 12.5 L 11.6 13 L 10.5 12 L 11 11 L 10.2 10 L 9 8.5 Z" />
    </svg>
  );
}

function MailIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.4}
      strokeLinecap="round"
      strokeLinejoin="round"
      width={20}
      height={20}
      aria-hidden="true"
      {...props}
    >
      <rect x="3" y="6" width="18" height="13" rx="1.5" />
      <polyline points="3.5 7 12 13 20.5 7" />
    </svg>
  );
}

function LinkedInIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.4}
      strokeLinecap="round"
      strokeLinejoin="round"
      width={20}
      height={20}
      aria-hidden="true"
      {...props}
    >
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <line x1="7" y1="10" x2="7" y2="17" />
      <circle cx="7" cy="7" r="0.6" fill="currentColor" stroke="none" />
      <path d="M 11 17 L 11 10" />
      <path d="M 11 12.5 C 11 11 12.2 10 13.8 10 C 15.4 10 16.5 11.1 16.5 12.5 L 16.5 17" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="relative isolate w-full bg-stone">
      <div className="mx-auto w-full max-w-[1200px] px-6 pb-7 pt-20 md:px-12 md:pt-24">
        <div className="grid gap-12 md:grid-cols-3 md:gap-14">
          {/* Brand */}
          <div className="flex flex-col">
            <span
              className="font-display uppercase text-cream/70"
              style={{
                fontSize: "1.3rem",
                fontWeight: 700,
                letterSpacing: "5px",
                lineHeight: 1,
              }}
            >
              ALDEA
            </span>
            <p
              className="mt-6 max-w-[260px] font-display text-cream/85"
              style={{ fontSize: "1rem", lineHeight: 1.5, fontWeight: 400 }}
            >
              Technology with{" "}
              <span className="italic text-moss-glow">open doors</span>.
            </p>
            <p className="mt-4 font-mono text-[0.58rem] uppercase tracking-[0.3em] text-cream/35">
              Galicia, España · Remote worldwide
            </p>
          </div>

          {/* Navigate */}
          <div className="flex flex-col">
            <span className="font-mono text-[0.58rem] uppercase tracking-[0.3em] text-cream/35">
              Navegar
            </span>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="font-sans text-cream/55 transition-colors duration-200 hover:text-cream"
                    style={{ fontSize: "0.85rem" }}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="flex flex-col">
            <span className="font-mono text-[0.58rem] uppercase tracking-[0.3em] text-cream/35">
              Contacto
            </span>
            <ul className="mt-5 space-y-4">
              <li>
                <a
                  href={WHATSAPP_HREF}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-3 font-sans text-cream/55 transition-colors duration-200 hover:text-cream"
                  style={{ fontSize: "0.85rem" }}
                >
                  <WhatsAppIcon className="text-cream/40 transition-colors duration-200 group-hover:text-cream/85" />
                  Escríbenos por WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={EMAIL_HREF}
                  className="group inline-flex items-center gap-3 font-sans text-cream/55 transition-colors duration-200 hover:text-cream"
                  style={{ fontSize: "0.85rem" }}
                >
                  <MailIcon className="text-cream/40 transition-colors duration-200 group-hover:text-cream/85" />
                  hola@aldea.tech
                </a>
              </li>
              <li>
                <a
                  href={LINKEDIN_HREF}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-3 font-sans text-cream/55 transition-colors duration-200 hover:text-cream"
                  style={{ fontSize: "0.85rem" }}
                >
                  <LinkedInIcon className="text-cream/40 transition-colors duration-200 group-hover:text-cream/85" />
                  Síguenos en LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 flex flex-col gap-3 border-t border-cream/[0.06] pt-7 md:flex-row md:items-center md:justify-between">
          <span className="font-mono text-[0.58rem] uppercase tracking-[0.3em] text-cream/35">
            © 2026 ALDEA. Todos los derechos reservados.
          </span>
          <a
            href="/privacidad"
            className="font-mono text-[0.58rem] uppercase tracking-[0.3em] text-cream/35 transition-colors duration-200 hover:text-cream/65"
          >
            Política de Privacidad
          </a>
        </div>
      </div>
    </footer>
  );
}
