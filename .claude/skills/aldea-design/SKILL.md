---
name: aldea-design
description: Use this skill whenever working on the ALDEA project specifically. Triggers on any mention of ALDEA, aldea, the village journey concept, Celtic design, Galician branding, or any component within the ALDEA website. This skill contains brand-specific design tokens, logo usage rules, icon specifications, section naming conventions, and the journey UX metaphor that defines the entire site experience.
---

This skill defines the ALDEA brand system. Every visual decision in the ALDEA project must follow these rules.

## Logo

The ALDEA logo is a Romanesque stone arch with double-arch lines, stone voussoir blocks at the crown, two classical columns with bases, a winding path going through the arch into green hills, and an ember terracotta sun rising behind the landscape. The wordmark reads ALDEA in clean sans-serif with wide letter-spacing. The sub-tagline reads ROOTED IN GALICIA. OPEN TO ALL.

The logo image file is at /public/images/aldea-logo.png. Always use it as an img tag. Never recreate the logo as SVG code or any other format. On dark backgrounds, do NOT use the full logo PNG with CSS filters. Use a text wordmark instead: ALDEA in Cormorant Garamond, weight 700, letter-spacing 5px, uppercase, cream color at 70% opacity. The full arch logo PNG is only used on light or transparent backgrounds (navbar, loader). On light backgrounds use the original colors. In the navbar the logo height is 36px. In the loading screen the logo height is 80px.

## Hero image

The hero uses a full-bleed photograph of a Galician stone village path at golden hour sunset. The file is at /public/images/aldea-hero-village.png. It must depict stone houses, green hills, a dirt or stone path, and warm golden light. It must never show London, a modern city, the sea, or any generic stock photography.

Apply the image as an img element with object-fit cover and object-position center 40 percent. Overlay it with a gradient from transparent at the top to 70 percent dark at the bottom. GSAP scales the image from 1.1 to 1.25 on scroll for a parallax zoom effect.

## Journey metaphor

The entire site is a journey through a Celtic village. Sections are not blocks on a page — they are stops along a path. Every transition must feel like movement through space.

The Arrival is the Hero section. The visitor sees the path, the village, golden light. They want to walk in.

The Gate is the Philosophy section. The visitor passes through the stone arch. Words reveal one by one as they walk through. This section is pinned and scroll-driven.

The Path is the Process section. The visitor walks through the village. Each of the 5 process steps is a stop — a house they visit. The first 3 are tagged Gratuito meaning free. Steps 4 and 5 have no free tag.

The Square is the Services section. The village center where all crafts are displayed. Service cards represent different artisans.

The Community is the Numbers section. The village's collective achievements shown as animated counters.

The Sectors section shows industries where ALDEA has experience. Focused on SMEs.

The Invitation is the CTA section. The open door. Come in, stay, build together. The ember button — the warmest element on the page.

## Color palette

Stone #1E1C18 is primary text and dark section backgrounds. Moss #3D5A3E is the primary brand accent used for buttons, links, and active states. Moss Light #4A7A4C is for hover states. Moss Glow #5B8F5D is for active and glow states. Heather #8B6F8E is the secondary accent used for blockchain and innovation-related elements. Ocean #3A6B7E is the tertiary accent for development and data elements. Ember #C4734F is the CTA accent used exclusively for the main conversion button — never anywhere else on the page. Ember Light #D4845F is the CTA hover state. Gold #B8943E is for premium details and custom solutions. Cream #F5F2EB is the page background. White #FDFCF9 is for card surfaces. Fog #D4CFC5 is for borders and dividers.

Usage rules: Moss at 0.06 opacity for subtle backgrounds. Moss at 0.15 for borders. Moss at full opacity only for buttons and key accents. Ember is reserved for a single CTA button per page. Every section should alternate between cream, white, stone, and cream-dark backgrounds to create visual rhythm.

## Typography

Display headings use Cormorant Garamond loaded via next/font at weights 400, 500, 600, and 700. Body text uses DM Sans at weights 300, 400, 500, 600, and 700. Labels and technical text use Space Mono at weights 400 and 700.

Heading sizes: h1 uses clamp from 3.2rem to 7rem, h2 uses clamp from 2.2rem to 3.6rem, h3 uses 1.3 to 1.5rem. Body text is 0.86 to 1.05rem. Labels are 0.58 to 0.68rem with 3 to 4px letter-spacing in uppercase. Button text is 0.85 to 0.9rem at weight 600.

## Section headers

Every section header follows a three-part pattern. First is the label in Space Mono at 0.65rem with 4px letter-spacing, uppercase, moss green color, preceded by a 32px horizontal line. Second is the title in Cormorant Garamond at weight 600 with tight line-height. Italic words within titles use weight 400 and moss color. Third is an optional subtitle in DM Sans at weight 300 with 60 percent opacity and max-width between 480 and 600px.

## Service icons

Each service has a custom SVG icon that is specific to its topic. Never use generic icon libraries. All icons use 1.2 to 1.3px stroke weight and are sized at 44px by 44px.

AI Agents uses a brain silhouette with neural connection dots and terminal blocks below, colored in moss. AI Workflows uses four connected nodes in a diamond formation with flow lines, colored in moss. Blockchain Solutions uses two chain-link rectangles with connecting lines, colored in heather. Web and App Development uses a browser window with code brackets inside, colored in ocean. Automations uses a gear or sun shape with a lightning bolt through the center, colored in ember. Custom Solutions uses a diamond gemstone shape with facet lines, colored in gold.

## Buttons

Primary buttons use moss background with cream text, pill shape at border-radius 100px, and a before pseudo-element that fills from bottom on hover using translateY from 100 percent to 0. Scale increases to 1.02 on hover. Include a right arrow icon that slides 5px right on hover.

The CTA button uses ember color with the same structure. It appears only once per page in the Invitation section.

Secondary or ghost buttons use transparent background with 1px border. Border darkens on hover with a faint background tint.

## Process flow blocks

The process is displayed as a vertical flow of blocks connected by a thin vertical line. Each block branches off the line. The first 3 blocks are tagged with a green Gratuito badge. Blocks 4 and 5 have no tag. The connecting line draws itself progressively with scroll using stroke-dashoffset animation.

## Tablet container

Some sections live inside a tablet or device mockup frame that is pinned to the viewport center. The frame has 24px border-radius, 1px fog border, and a shadow at 0 40px 120px with 10 percent opacity. Content inside transitions vertically as the user scrolls. The tablet concept is disabled on mobile where sections stack normally.

## Footer

Dark stone background. Three columns: brand with inverted logo, navigation links, and contact with only WhatsApp, email, and LinkedIn. No YouTube, Instagram, or Twitter in version 1.

## Accessibility

All animations must respect prefers-reduced-motion by disabling when the media query matches. Custom cursor must be hidden on touch devices. All SVG illustrations need aria-label attributes. Color contrast must meet WCAG AA: stone on cream is 7 to 1 or higher, cream on moss is 4.5 to 1 or higher.

## What this project must never look like

It must never look like a generic tech consultancy website. It must never use blue or purple gradients. It must never use Inter or Roboto fonts. It must never use stock photos of people shaking hands. It must never look like a Tailwind UI template demo. It must never look like Plain Concepts, Sngular, or Accenture.