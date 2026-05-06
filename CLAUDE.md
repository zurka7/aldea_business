# CLAUDE.md — ALDEA Website

## Project context

Read `website_info.txt` first — it contains the full brand identity, business model, UX concept, colors, typography, and design philosophy. That file is the source of truth for WHAT to build.

The `website_components/` folder contains individual specs for each section. Read the relevant .txt file before building each component.

## Stack

- **Next.js 14+** (App Router, TypeScript)
- **Tailwind CSS v4**
- **Magic UI** — use for premium animated components (text-reveal, shimmer-button, number-ticker, animated-beam, blur-fade, particles, border-beam, marquee). Prefer Magic UI components over writing animations from scratch.
- **GSAP + ScrollTrigger** — scroll-driven animations, pinned sections, horizontal scroll, parallax
- **@studio-freight/lenis** — smooth scrolling
- **Supabase** — contact form backend
- **Resend** — transactional emails
- **next-intl** — i18n (Spanish default + English)
- **Vercel** — deployment

## Assets

- Logo: `/public/images/aldea-logo.png` — use as `<img>`, never recreate as SVG/code
- Hero photo: `/public/images/aldea-hero-village.png` — full-bleed with parallax
- On dark backgrounds, apply `filter: brightness(0) invert(1)` to the logo

## Design rules — NON-NEGOTIABLE

### DO
- Use Magic UI components for text reveals, button effects, number animations, and particle backgrounds
- Custom SVG icons per service (topic-specific, 1.2px stroke weight)
- Grain textures on dark sections (SVG feTurbulence, opacity 0.03-0.04)
- Custom cursor (20px, mix-blend-mode: difference, disable on touch)
- Varied animation types per element (clip-path, scale, horizontal slide, line draw — not just fadeInUp)
- Film-grain animation on hero (steps(1) at 0.5s)
- Asymmetric layouts and varied section rhythm
- Respect `prefers-reduced-motion` on ALL animations

### DO NOT
- Use Lucide, Heroicons, or any generic icon library
- Use Inter, Roboto, or system fonts
- Apply the same animation to every element
- Use blue/purple gradients anywhere
- Use border-radius: 8px uniformly — vary: 100px pills, 20px large cards, 0 for sharp moments
- Write `any` in TypeScript
- Install dependencies not listed above without asking
- Create multiple pages — v1 is single-page
- Add dark mode, blog, chatbot, or user auth

## Colors

```
--stone: #1E1C18
--moss: #3D5A3E (primary accent)
--heather: #8B6F8E (secondary)
--ocean: #3A6B7E (tertiary)
--ember: #C4734F (CTA ONLY — used once per page)
--gold: #B8943E (premium details)
--cream: #F5F2EB (page background)
--white: #FDFCF9 (card surfaces)
--fog: #D4CFC5 (borders)
```

## Typography

- Display: Cormorant Garamond (headings, quotes) — load via next/font
- Body: DM Sans (paragraphs, buttons, nav)
- Mono: Space Mono (labels, technical text)

## Component workflow

1. Read `website_info.txt` for context
2. Read the specific `website_components/[component].txt` for that section
3. Check if Magic UI has a relevant component (text-reveal for headlines, number-ticker for metrics, shimmer-button for CTAs, etc.)
4. Build the component matching the spec exactly
5. Commit: `feat: build [component name]`

## Commits

Prefixes: `feat:`, `fix:`, `style:`, `refactor:`, `chore:`. English, imperative, one line.