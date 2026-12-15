---
name: Tomer Mayost Portfolio — Production Control Room
description: Matte dark printed-circuit control room with cool slate instrument surfaces and a crisp phosphor-mint signal.
colors:
  bg: "#0a0c0f"
  well: "#0b0e12"
  band: "#0c0f13"
  surface: "#0f1318"
  surface-2: "#161b22"
  diagram-paper: "#f4f6f8"
  line: "#1e242c"
  line-2: "#232a33"
  line-3: "#343d48"
  line-interactive: "#556270"
  fg: "#e8ecef"
  fg-2: "#c9d0d7"
  muted: "#a3acb6"
  faint: "#8c96a0"
  faint-2: "#6b7580"
  accent: "#7cf29a"
  accent-hover: "#b6f9c6"
  on-accent: "#06210f"
typography:
  display:
    fontFamily: "IBM Plex Sans Hebrew, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "4.5rem"
    fontWeight: 700
    lineHeight: 1.04
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "IBM Plex Sans Hebrew, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "2.75rem"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  title:
    fontFamily: "IBM Plex Sans Hebrew, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.01em"
  body:
    fontFamily: "IBM Plex Sans Hebrew, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: "0em"
  label:
    fontFamily: "IBM Plex Mono, IBM Plex Sans Hebrew, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
    fontSize: "0.8125rem"
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: "0.02em"
rounded:
  2xs: "4px"
  xs: "6px"
  seg: "7px"
  sm: "8px"
  md: "10px"
  inner: "12px"
  lg: "14px"
  xl: "16px"
  stage: "18px"
  pill: "999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "40px"
  section: "96px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    typography: "{typography.body}"
    rounded: "{rounded.sm}"
    padding: "12px 22px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.accent-hover}"
    textColor: "{colors.on-accent}"
  button-outline:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.fg}"
    typography: "{typography.body}"
    rounded: "{rounded.sm}"
    padding: "12px 22px"
    height: "44px"
  card-surface:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.fg}"
    rounded: "{rounded.xl}"
    padding: "24px"
  tech-chip:
    backgroundColor: "{colors.band}"
    textColor: "{colors.fg-2}"
    typography: "{typography.label}"
    rounded: "{rounded.xs}"
    padding: "6px 12px"
---

# Design System: Tomer Mayost Portfolio — Production Control Room

## Overview
**Creative North Star: "The Production Control Room"**

Inspired by Tomer's dual background in practical electronics engineering and high-availability cloud backend systems, the interface feels like an understated, precision-machined hardware and telemetry console. Subtle printed-circuit traces sit quietly in the matte charcoal ground while clean slate panels present real product windows, live system topologies, and exploded architectural layers.

Precision replaces decoration. Rather than relying on artificial neon halos, chromatic drop-shadows, or gradient-clipped display text, hierarchy comes from crisp 1px structural borders, neutral physical elevation shadows, generous inset breathing room, and one disciplined phosphor-mint status color reserved strictly for live signals and primary actions.

**Key Characteristics:**
- Matte obsidian-slate printed-circuit backdrop (`pcb.svg`) paired with quiet, high-contrast instrument panels.
- Single phosphor-mint signal color used purposefully for primary actions, active telemetry states, and section kickers.
- Bilingual typographic harmony (`IBM Plex Sans Hebrew` + `IBM Plex Mono`) tuned independently for English LTR and Hebrew RTL reading rhythm.
- Hardware-grade restraint: solid typographic fills, neutral elevation shadows, and comfortable interior container insets (`>=8px–16px`).

## Colors
A disciplined monochrome slate chassis punctuated by a single high-visibility phosphor-mint operational signal.

### Primary
- **Phosphor Mint** (`#7cf29a`): Primary CTA fill, section kickers (`// services`), active pipeline nodes, and live telemetry checkmarks.
- **Phosphor Mint Bright** (`#b6f9c6`): Hover state fill for primary CTAs and active interactive accents.
- **Deep Forest Ink** (`#06210f`): High-contrast dark ink placed exclusively on solid mint fills (`>=11:1` contrast).

### Neutral
- **Chassis Obsidian** (`#0a0c0f`): Root page canvas beneath the sparse printed-circuit trace layer.
- **Recessed Band** (`#0c0f13`): Full-bleed horizontal section bands (Experience strip, Engineering section) and recessed tab wells.
- **Instrument Slate** (`#0f1318`): Elevated cards, product browser frames, terminal panels, and testimonial enclosures.
- **Hairline Trace / Panel Rule / Structural Edge** (`#1e242c` / `#232a33` / `#343d48`): Three-step structural border ramp from subtle section dividers to interactive control outlines.
- **Primary Readout / Secondary Readout** (`#e8ecef` / `#c9d0d7`): Crisp off-white headline and primary narrative copy without harsh pure-white halation.
- **Muted Slate / Faint Telemetry** (`#a3acb6` / `#8c96a0`): Supporting descriptions and monospace metadata labels, always maintaining `>=4.5:1` WCAG AA contrast against dark surfaces.
- ** ornamental Separator** (`#6b7580`): Non-essential decorative middots (`·`) and slash dividers (`aria-hidden="true"` only; never used for readable text).

### Named Rules
**The Single Signal Rule.** Phosphor Mint is the sole chromatic hue in the system; never introduce secondary accent colors (purple, blue, amber, or cyan) into UI chrome.
**The Solid Readout Rule.** All headlines, emphasis phrases, and metrics use solid color fills (`#e8ecef` or `#7cf29a`) — never `background-clip: text` gradients.

## Typography
**Display / Body Font:** `IBM Plex Sans Hebrew` with system sans fallbacks — engineered for technical clarity with native, balanced Hebrew and Latin proportions.
**Label / Monospace Font:** `IBM Plex Mono` falling back to `IBM Plex Sans Hebrew` so inline Hebrew labels maintain consistent stroke weight alongside Latin code and metrics.

### Hierarchy
- **Display** (700 weight, `clamp(2.5rem, 6.1vw, 5.5rem)`,tight line-height in LTR and slightly relaxed in RTL): Hero value proposition.
- **Headline (`h2`)** (700 weight, `clamp(2rem, 4.2vw, 3.375rem)`, `1.1` line-height in LTR / `1.18` in RTL): Primary section anchors, preceded by a monospace `// kicker`.
- **Title (`h3`)** (600–700 weight, `1.125rem–2.25rem`): Service cards, Bento project titles, and process stages.
- **Body** (400 weight, `1.0625rem` base, `1.65` line-height, `60ch–68ch` measure): Scannable business copy and case-study narratives.
- **Label / Kicker** (500 weight, `0.8125rem`, `0.02em` tracking in LTR, tightened word-spacing in Hebrew): Section coordinates, stack badges, and metric captions.

## Layout
 Content aligns to a `75rem` (`1200px`) centered container (`.wrap`) with `20px` mobile and `32px` desktop inline gutters. Major landing sections maintain generous vertical separation (`96px–112px`) alternating between open PCB canvas sections and full-bleed recessed bands (`bg-band border-y border-line`). Work cards arrange in a 6-column Bento grid at `lg` (`1024px+`), a 2-column balanced grid at `md` (`768px+`), and a single scannable column on mobile. Case studies pair a sticky `1fr` metrics/stack rail with a `2.2fr` narrative column.

## Elevation & Depth
Depth is communicated through surface luminance steps, crisp `1px` top-edge highlights (`inset 0 1px 0 rgba(255, 255, 255, 0.06)`), and neutral dark physical shadows — never colored neon drop-shadows.

- **Shadow Vocabulary:**
  - `elev-0` (Recessed Well): `inset 0 1px 2px rgba(0, 0, 0, 0.55)` on `#0b0e12` for filter tracks and tab rails.
  - `elev-1` (Raised Card): `0 1px 2px rgba(0, 0, 0, 0.4), 0 12px 32px -12px rgba(0, 0, 0, 0.6)` for service cards, project cards, and testimonials.
  - `elev-2` (Floating Module): `0 2px 4px rgba(0, 0, 0, 0.5), 0 40px 90px -24px rgba(0, 0, 0, 0.85)` for the hero system stage and release terminal.

**The Zero Neon Halo Rule.** Interactive hover and active states communicate focus through crisp border brightening (`1px solid #7cf29a`) and physical `translateY` lift with neutral black shadows — never blurred colored `box-shadow` glows on dark backgrounds.

## Shapes
- **Buttons & Controls:** `8px` radius (`rounded-sm`) for tactile precision; `10px` outer / `7px` inner concentric radii for segmented tab bars.
- **Panels & Cards:** `14px–16px` radius for elevated cards and Bento windows, paired with `10px` inner browser frames so nested radii remain concentric.
- **Badges & Pills:** `6px` radius for monospace stack chips with comfortable interior padding (`>=6px 10px` or `8px 12px` wherever bordered), and `999px` pill radius for the hero identity badge.

## Components
- **Primary Button (`.btn-primary`):** Solid Phosphor Mint surface with Deep Forest Ink bold label, `44px` minimum touch height, `8px` radius, subtle top-edge specular inset, brightening to `#b6f9c6` on hover with a `-1px` physical lift and `2px` mint `:focus-visible` ring (`3px` offset).
- **Outline Button (`.btn-outline`):** Dark instrument surface with `1px` structural edge (`#343d48`), `44px` minimum height, shifting border and label to `#7cf29a` on hover.
- **Navigation Header:** Sticky translucent obsidian bar (`backdrop-blur-md`, `64px` height) with `>_` terminal brand link, desktop section anchors, accessible mobile section disclosure menu, language switcher (`עברית` / `English`), and primary Contact CTA.
- **Tech Chip & Badge:** Monospace bordered tag (`#343d48` border) with adequate vertical and horizontal inset padding so glyphs never crowd the border.
- **Bento Project Window (`ProjectCard`):** Stretched-link card (`elev-1`) housing a framed browser window (traffic-light header + `16:9` screenshot or light-panel architecture diagram) above category metadata, title, business pitch, technology stack readout, and elevated secondary links (Store / GitHub).
- **Living System Map (`HeroSystem`):** SVG PCB flow diagram (`Customers → App → Data → Backup` + `Monitoring`, mirrored natively in RTL) paired with a production release checklist terminal.
- **Engineering X-Ray (`EngineeringXray`):** Tabbed 4-project isometric stack breakdown (`Interface`, `Logic`, `Data`, `Services`, `Testing`) that flattens into a clean stepped vertical stack on narrow mobile viewports.

## Do's and Don'ts

### Do:
- **Do** use solid `#e8ecef` or `#7cf29a` fills on all headings, hero emphasis phrases, and finale titles.
- **Do** rely on neutral black shadows (`--shadow-1`, `--shadow-2`, `--shadow-3`) and crisp `1px` borders (`#232a33`, `#343d48`, or `#7cf29a` on hover/focus) for depth.
- **Do** give every bordered badge, pill, browser header bar, and container generous interior padding so text and child indicators never sit flush against borders.
- **Do** use CSS logical properties (`ms-*`, `me-*`, `ps-*`, `pe-*`, `inset-inline-*`, `border-s-*`) and `<bdi dir="ltr">` around mixed technical names, metrics, and URLs in Hebrew RTL.
- **Do** preserve instant, non-animated state changes under `prefers-reduced-motion: reduce` without stripping focus visibility or interactive clarity.

### Don't:
- **Don't** apply `background-clip: text` gradients to headlines, hero accents, or contact titles.
- **Don't** apply blurred chromatic `box-shadow` glows (`rgba(124, 242, 154, ...)`) around buttons, cards, terminals, or timeline nodes on dark surfaces.
- **Don't** nest bordered elevated cards inside other bordered elevated cards when a hairline divider or plain layout group suffices.
- **Don't** use `--color-faint-2` (`#6b7580`) for readable text or labels (reserve it strictly for `aria-hidden="true"` decorative separators).
- **Don't** hide primary site navigation on mobile screens without an accessible, keyboard-operable mobile navigation disclosure.
