---
name: AECS
description: One persistent architectural journey with quiet HTML controls.
colors:
  navy: "#072b62"
  ink: "#06162b"
  orange: "#f28a00"
  paper: "#edf1f3"
  muted: "#b7c9d9"
  line: "rgba(213,232,248,.22)"
  action-ink: "#101f33"
  action-hover: "#ffa828"
  panel-ink: "#17324c"
  panel-line: "#c1cdd4"
  field: "#fff"
typography:
  display:
    fontFamily: "'Urbanist Variable',sans-serif"
    fontSize: "clamp(54px,6.1vw,96px)"
    fontWeight: 480
    lineHeight: 1.02
    letterSpacing: "-.04em"
  chapter-body:
    fontFamily: "'Urbanist Variable',sans-serif"
    fontSize: "15px"
    lineHeight: 1.65
    letterSpacing: ".005em"
  panel-heading:
    fontFamily: "'Urbanist Variable',sans-serif"
    fontSize: "36px"
    fontWeight: 500
    lineHeight: 1.12
    letterSpacing: "-.035em"
  panel-body:
    fontFamily: "'Urbanist Variable',sans-serif"
    fontSize: "14px"
    lineHeight: 1.7
  action:
    fontFamily: "'Urbanist Variable',sans-serif"
    fontSize: "12px"
    fontWeight: 650
rounded:
  square: "0"
spacing:
  form-gap: "17px"
  form-grid-gap: "16px"
  panel-padding: "38px 42px"
  panel-padding-mobile: "25px"
components:
  button-primary:
    backgroundColor: "{colors.orange}"
    textColor: "{colors.action-ink}"
    typography: "{typography.action}"
    padding: "0 22px"
  button-primary-hover:
    backgroundColor: "{colors.action-hover}"
  input:
    backgroundColor: "{colors.field}"
    textColor: "{colors.panel-ink}"
    rounded: "{rounded.square}"
    padding: "10px 11px"
  details-drawer:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.panel-ink}"
    padding: "{spacing.panel-padding}"
    width: "min(580px,100%)"
---

# Design System: AECS

## Overview

**Creative North Star: "One persistent architectural journey"**

Monumental pale stone, navy, glass and precise orange light form one connected 3D world. HTML headings, controls and a light details drawer carry readable content while the architecture leads. The direction is pinned in PRODUCT.md and .impeccable/surface.md.

**Key Characteristics:**
- Continuous camera travel through seven chapters.
- Generous Urbanist lettering and restrained rectangular controls.
- Tailored mobile compositions and a quiet architectural fallback.

Source capture: src/app/*.css, layout.tsx and src/components/journey/. Browser checks covered seven chapters, phone layouts, menu navigation, globe selection, forms and portal return. This document records source tokens and behavior.

## Colors

Orange marks primary actions, active navigation, focus and architectural light. Navy and ink anchor the world; paper and muted blue support overlay text. The drawer reverses to paper with dark panel ink and fine panel dividers. Scene material colors live in the Three.js source; the frontmatter records actual CSS values, not a synthesized material palette.

## Typography

Use Urbanist Variable throughout, loaded locally through @fontsource-variable/urbanist, with sans-serif fallback. Display headings use two lines and a quieter blue second line. Compact labels support the large, lightly weighted display; drawer prose uses a comfortable reading measure (64ch maximum).

The original AECS logo from the supplied public website appears in the header and architectural signage. Preserve its aspect ratio and original artwork. The adjacent AECS name is plain text.

## Layout

**The Continuity Rule.** Keep chapters inside one persistent world with fixed HTML overlays, header and bottom chapter navigation.

Desktop copy starts at 8.2% left and 31% top, at 42% width with a 610px maximum. Header/footer use 4.2% horizontal gutters. The full-height drawer enters from the right; its backdrop covers the world.

At 1000px and below, copy widens and gutters shift. At 650px and below, the header simplifies, chapter navigation occupies its own footer row, copy uses 85% width, and headings use clamp(48px,11.8vw,68px). Chapters containing links, destination buttons or an institution select receive distinct offsets and 43px headings. Short mobile screens (height ≤740px) further tighten linked chapters. The drawer uses mobile padding; form pairs collapse below 400px. Wide layouts adjust at 1800px; the camera separately reframes below 760px.

## Elevation & Depth

Depth comes from modeled stone, translucent glass, reflections, atmospheric lighting and camera travel. HTML uses tonal layers and fine borders. The drawer backdrop is rgba(2,12,26,.65) with 12px blur; the active chapter dot has an orange halo. Avoid introducing a general card-shadow system.

## Shapes

Buttons, fields, destination selectors and the drawer are rectangular. Circles belong to chapter/status dots, the mouse hint and architectural rings/portal forms. Fine rules separate navigation and editorial content.

## Components

- Primary action: orange fill, dark text, arrow, 48px minimum height; hover brightens and increases the gap. Mobile minimum height is 44px.
- Chapter navigation: connected dots, orange active halo and desktop hover/focus labels; the full-screen menu uses large numbered rows.
- Destination selector: compact bordered rectangles; selected state reverses to paper. Globe rotation also has an HTML control. Institution research uses a native select.
- Details drawer: light surface, strong heading, editorial lists and official-resource links. Forms use white square fields and distinct notice, error and success fills.
- Focus uses an orange outline; light form fields use a darker amber outline. Preserve keyboard focus handling, Escape dismissal and disabled states.
- Chapter reveal uses .8s easing; drawer reveal uses .45s; portal return uses a 1.4s light wipe. Reduced motion disables CSS animation/transitions and uses the simple architectural presentation; simple mode and WebGL failure also retain HTML access.

## Do's and Don'ts

- Do preserve the connected architectural world and chapter-specific mobile layouts.
- Do keep readable content and essential controls in HTML.
- Do retain plain-text AECS until an original logo is supplied.
- Don't replace the journey with stacked marketing sections or a card grid.
- Don't introduce pill buttons, a second typeface or invented branding.
- Don't fabricate student outcomes, partnerships, portraits or business details.

## Architectural upgrade notes
The facade uses three nested extruded portals, curtain-wall bays, instanced fins, a canopy, a paved approach and bounded-resolution reflecting pools. Interiors share detailed floors, mullions, ceiling slats, illuminated openings, material finishes and authored furniture. Keep the central travel aisle clear. Camera control points live in src/lib/camera-path.ts, with intermediate door-aligned positions and a separate gaze spline. Mobile changes field of view instead of moving the camera through walls. Scene imports preload ahead; visited scenes stay mounted and visibility follows camera distance. All principal copy remains HTML. 3D labels use the local Urbanist TTF, and authentic photographs retain source attribution. On short desktop windows, copy uses a 44px display and tighter vertical spacing to clear the footer.

## December 2026 transformation
The approved transformation adds locally licensed Fraunces italic to Urbanist, warm limestone #d8cdb9, bronze #ac9774, sky #72858b and paper #f5f0e6. This supersedes the earlier single-typeface restriction. The original AECS logo and navy/orange identity remain. Curved curtain walls, open stone arches, vaulted spaces and layered landscapes carry the spatial language. Fixed-count blended lighting and adaptive resolution preserve shader caches; demand rendering remains idle at rest. Headers follow actual camera entry thresholds.
