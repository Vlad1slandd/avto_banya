---
name: АвтоБаня · PAV Deteiling
description: Brutalist-industrial mobile detailing bay terminal with sharp 2px geometry, condensed Oswald display type, and tabular JetBrains Mono pricing for Severskaya.
colors:
  signal-orange: "#f97316"
  signal-orange-hover: "#fb923c"
  signal-orange-press: "#ea580c"
  signal-orange-tint: "rgba(249, 115, 22, 0.14)"
  border-accent: "rgba(249, 115, 22, 0.72)"
  obsidian-ground: "#050608"
  steel-surface: "#0c0e12"
  elevated-steel: "#141820"
  machined-white: "#f4f6f9"
  brushed-steel: "#a1a9b8"
  muted-slate: "#767f90"
  hairline-subtle: "rgba(255, 255, 255, 0.1)"
  hairline-strong: "rgba(255, 255, 255, 0.22)"
typography:
  display:
    fontFamily: "\"Oswald\", Impact, sans-serif"
    fontSize: "clamp(2.5rem, 11.5vw, 5.25rem)"
    fontWeight: 700
    lineHeight: 0.94
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "\"Oswald\", Impact, sans-serif"
    fontSize: "clamp(1.75rem, 6.5vw, 2.75rem)"
    fontWeight: 700
    lineHeight: 0.98
    letterSpacing: "-0.02em"
  title:
    fontFamily: "\"Oswald\", Impact, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "0.01em"
  body:
    fontFamily: "\"Manrope\", system-ui, -apple-system, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: "0em"
  label:
    fontFamily: "\"JetBrains Mono\", ui-monospace, monospace"
    fontSize: "0.75rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.08em"
rounded:
  sharp: "2px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "20px"
  xl: "44px"
  2xl: "64px"
components:
  button-primary:
    backgroundColor: "{colors.signal-orange}"
    textColor: "{colors.obsidian-ground}"
    typography: "{typography.title}"
    rounded: "{rounded.sharp}"
    padding: "12px 20px"
    height: "50px"
  button-primary-hover:
    backgroundColor: "{colors.signal-orange-hover}"
  button-primary-active:
    backgroundColor: "{colors.signal-orange-press}"
  button-secondary:
    backgroundColor: "{colors.steel-surface}"
    textColor: "{colors.machined-white}"
    typography: "{typography.title}"
    rounded: "{rounded.sharp}"
    padding: "12px 20px"
    height: "50px"
  button-secondary-hover:
    backgroundColor: "{colors.elevated-steel}"
  card-service:
    backgroundColor: "{colors.steel-surface}"
    textColor: "{colors.machined-white}"
    rounded: "{rounded.sharp}"
    padding: "18px"
  card-service-selected:
    backgroundColor: "{colors.elevated-steel}"
  chip-service:
    backgroundColor: "{colors.obsidian-ground}"
    textColor: "{colors.machined-white}"
    rounded: "{rounded.sharp}"
    padding: "10px 12px"
    height: "46px"
  chip-service-selected:
    backgroundColor: "{colors.signal-orange-tint}"
    textColor: "{colors.machined-white}"
  chip-extra:
    backgroundColor: "{colors.obsidian-ground}"
    textColor: "{colors.brushed-steel}"
    rounded: "{rounded.sharp}"
    padding: "8px 12px"
    height: "44px"
  chip-extra-selected:
    backgroundColor: "{colors.signal-orange-tint}"
    textColor: "{colors.machined-white}"
  input-note:
    backgroundColor: "{colors.obsidian-ground}"
    textColor: "{colors.machined-white}"
    rounded: "{rounded.sharp}"
    padding: "12px 14px"
    height: "52px"
  segmented-control:
    backgroundColor: "{colors.obsidian-ground}"
    textColor: "{colors.brushed-steel}"
    rounded: "{rounded.sharp}"
    padding: "4px"
  segmented-option-active:
    backgroundColor: "{colors.elevated-steel}"
    textColor: "{colors.machined-white}"
  legal-tab:
    backgroundColor: "{colors.obsidian-ground}"
    textColor: "{colors.brushed-steel}"
    rounded: "{rounded.sharp}"
    padding: "8px 14px"
    height: "44px"
  legal-tab-active:
    backgroundColor: "{colors.signal-orange-tint}"
    textColor: "{colors.signal-orange-hover}"
  topbar:
    backgroundColor: "{colors.obsidian-ground}"
    textColor: "{colors.machined-white}"
    height: "56px"
  rating-stamp:
    backgroundColor: "{colors.steel-surface}"
    textColor: "{colors.machined-white}"
    rounded: "{rounded.sharp}"
    padding: "8px 12px"
    height: "44px"
---

# Design System: АвтоБаня · PAV Deteiling

## Overview

**Creative North Star: "The Brutalist Bay Terminal"**

АвтоБаня · PAV Deteiling is built as a raw, high-contrast industrial service terminal tuned for mobile drivers in st. Severskaya. Pitch-black obsidian grounds, dark-steel panels, and razor-sharp 2px corners frame real hex-lit bay photography and tabular ruble pricing without soft SaaS decoration.

Note on product brief evolution: while `PRODUCT.md` originally referenced `#07080A` / `#11141B` and `Unbounded`, the shipped brutalist-industrial redesign intentionally shifted to deeper `#050608` / `#0c0e12` / `#141820` surfaces, `Oswald` condensed display headlines, `JetBrains Mono` telemetry/pricing, and a uniform `2px` sharp radius across every control.

**Key Characteristics:**
- **Machined brutalist geometry:** Every button, card, chip, input, and frame uses a uniform `2px` sharp corner radius with 1px structural borders.
- **Condensed industrial voice:** Uppercase `Oswald` display headings pair with `JetBrains Mono` tabular numbers and `Manrope` body copy.
- **Physical studio honesty:** Real Severskaya bay photography and a verified 5.0 Yandex Maps stamp anchor the first screen above any marketing prose.
- **Zero-shadow flat layering:** Depth comes from surface stepping (`#050608` → `#0c0e12` → `#141820`) and hairline borders, never ambient drop shadows.

## Colors

A single signal-orange accent (`#f97316`) drawn from the physical АвтоБаня bay cladding cuts through a three-step dark-steel neutral stack.

### Primary
- **Signal Orange** (`#f97316`): Primary action fills, active service card borders, scroll-progress bar, and key numeric highlights.
- **Signal Orange Hover** (`#fb923c`): Hover state for primary actions and high-legibility mono price labels on dark surfaces.
- **Signal Orange Press** (`#ea580c`): Active press state for primary buttons.
- **Signal Orange Tint** (`rgba(249, 115, 22, 0.14)`): Selected state fill for calculator service chips, extra filters, and active 152-ФЗ tabs.
- **Border Accent** (`rgba(249, 115, 22, 0.72)`): Hover and focus border highlight on interactive cards, buttons, and route links.

### Neutral
- **Obsidian Ground** (`#050608`): Page background, sticky topbar base, inset control wells, and high-contrast ink on orange fills.
- **Steel Surface** (`#0c0e12`): Default container background for service cards, calculator terminal, spec strip, map frame, and legal tabs wrapper.
- **Elevated Steel** (`#141820`): Selected service cards, active segmented control option, and contact row hover surface.
- **Machined White** (`#f4f6f9`): Primary headings, service titles, and active control text.
- **Brushed Steel** (`#a1a9b8`): Secondary descriptions, inactive tab/segmented labels, and metadata.
- **Muted Slate** (`#767f90`): Service index numbers (`01`–`07`), input placeholders, calculator hints, and footer colophon.
- **Hairline Subtle** (`rgba(255, 255, 255, 0.1)`): Default 1px section dividers, card borders, and table row separators.
- **Hairline Strong** (`rgba(255, 255, 255, 0.22)`): Emphasized structural borders on the calculator terminal, map frame, secondary buttons, and rating stamp.

### Named Rules
**The Signal Orange Rule.** Signal orange (`#f97316`) is reserved for primary CTAs, selected-state confirmations, and tabular price/rating telemetry; never flood large backgrounds with orange.

## Typography

**Display Font:** `Oswald` (with `Impact, sans-serif` fallback, local WOFF2 weights 600, 700)
**Body Font:** `Manrope` (with `system-ui, -apple-system, sans-serif` fallback, local WOFF2 weights 400, 500, 600, 700)
**Label/Mono Font:** `JetBrains Mono` (with `ui-monospace, monospace` fallback, local WOFF2 weights 500, 700)

**Character:** Condensed uppercase `Oswald` commands attention like stamped bay signage, `JetBrains Mono` locks prices, phone numbers, coordinates, and step tags into crisp tabular columns, and `Manrope` keeps Russian descriptions effortless to scan on 390px screens.

### Hierarchy
- **Display** (700, `clamp(2.5rem, 11.5vw, 5.25rem)`, line-height `0.94`, uppercase, `-0.02em`): Hero brand title (`АВТОБАНЯ / PAV DETEILING`).
- **Headline** (700, `clamp(1.75rem, 6.5vw, 2.75rem)`, line-height `0.98`, uppercase, `-0.02em`): Section titles (`УСЛУГИ И ПРАЙС`, `КАЛЬКУЛЯТОР ЗАПИСИ`, `БОКСЫ И ДОВЕРИЕ`, `АДРЕС И КОНТАКТЫ`).
- **Title** (700, `1.25rem` / `0.9375rem` on buttons, line-height `1.1`, uppercase, `0.01em`): Service card titles and primary/secondary button labels.
- **Body** (400–600, `1rem` base / `0.875rem` card copy, line-height `1.55`, max-width `60ch`): Service descriptions, section subtitles, and 152-ФЗ legal copy.
- **Label** (700, `0.75rem`, line-height `1.2`, `0.08em` tracking, `JetBrains Mono`): Spec strip items, calculator section headers, coordinates, phone button, and legal tabs.

### Named Rules
**The Tabular Telemetry Rule.** Every ruble price, phone number, operating hour, coordinate pair, and service index (`01`–`07`) must use `font-variant-numeric: tabular-nums` (`.tabular`) and `JetBrains Mono` so values align cleanly without layout jitter.

## Layout

Mobile-first single-column architecture (`320px` min-width, `390px` primary viewport) expanding to a `1160px` max-width centered container with `16px` mobile (`24px` at `>=640px`) inline padding. Sections stack vertically with `44px` (`64px` at `>=960px`) vertical padding separated by `1px` hairline borders.

- **Breakpoints:** `640px` (`sm` — 2-column calculator chips, 4-column spec strip, 3-column studio bento grid, desktop carousel arrows) and `960px` (`md` — horizontal calculator summary bar, 2-column `1.25fr 1fr` map + contacts split).
- **Horizontal Service Deck:** `80%` auto-columns on mobile with `scroll-snap-type: x mandatory` and `10px` gap, transitioning to `315px` fixed columns at `>=640px`.

## Elevation & Depth

The system uses **flat tonal layering with 1px structural borders** and **zero ambient drop shadows**. Depth is established strictly by stepping between `#050608` (ground), `#0c0e12` (surface), and `#141820` (elevated surface), reinforced by `1px` borders (`rgba(255, 255, 255, 0.1)` or `0.22`) and a `2px` inset bottom orange rule (`box-shadow: inset 0 -2px 0 #f97316`) on the active segmented body-type button.

### Named Rules
**The Zero-Shadow Slab Rule.** Never add blurred drop shadows or frosted glass panels; separate planes with surface luminance steps and 1px hairline borders.

## Shapes

Every interactive and structural container enforces a uniform **sharp 2px corner radius** (`--radius-sharp: 2px`). There are no pill buttons, soft 16px rounded cards, or organic blobs. Icons are strictly geometric `1.8px`–`2px` stroke SVGs with `stroke-linecap="square"` and `stroke-linejoin="miter"`.

### Named Rules
**The 2px Chamfer Rule.** All buttons, cards, chips, inputs, map frames, and tabs share `border-radius: 2px`—never mix rounded pills (`9999px`) or large radii into the terminal.

## Components

Components feel tactile, mechanical, and immediate: crisp 1px borders brighten on hover, buttons compress slightly (`scale(0.98)`) on press, and touch targets meet `>=44px` height throughout.

### Buttons
- **Shape:** Sharp chamfered rectangle (`2px` radius), `min-height: 50px`, `12px 20px` padding, uppercase `Oswald` 700.
- **Primary:** Signal Orange (`#f97316`) fill with Obsidian Ground (`#050608`) text.
- **Hover / Focus:** Shifts to `#fb923c` on hover; `2px solid #f97316` outline with `2px` offset on `:focus-visible`; `scale(0.98)` on `:active`.
- **Secondary:** Steel Surface (`#0c0e12`) fill, Machined White (`#f4f6f9`) text, `1px solid rgba(255, 255, 255, 0.22)` border, shifting to Elevated Steel (`#141820`) with `rgba(249, 115, 22, 0.72)` border on hover.

### Chips
- **Style:** Order-sheet service chips (`46px` min-height, `10px 12px` padding, `1px solid rgba(255, 255, 255, 0.1)` on `#050608`) include an `18x18px` square checkbox indicator and right-aligned tabular mono price. Extra filter chips (`44px` min-height, `8px 12px` padding) omit the checkbox and price.
- **State:** Selected chips switch to `rgba(249, 115, 22, 0.14)` tint fill with a solid `#f97316` border (and solid orange checkbox fill on core chips).

### Cards / Containers
- **Corner Style:** Sharp `2px` radius.
- **Background:** Steel Surface (`#0c0e12`) with a subtle pointer-tracking radial orange glow (`rgba(249, 115, 22, 0.08)`), stepping to Elevated Steel (`#141820`) with `#f97316` border when `.is-selected`.
- **Shadow Strategy:** Flat; zero drop shadows.
- **Border:** `1px solid rgba(255, 255, 255, 0.1)` default, `rgba(255, 255, 255, 0.22)` on hover.
- **Internal Padding:** `18px` on service cards and calculator terminal.

### Inputs / Fields
- **Style:** `52px` min-height, `12px 14px` padding, `2px` radius, `#050608` background, `1px solid rgba(255, 255, 255, 0.1)` border, `#767f90` placeholder.
- **Focus:** Border shifts to `#f97316` alongside global `2px solid #f97316` `:focus-visible` ring.

### Navigation
- **Style:** Sticky `56px` topbar (`rgba(5, 6, 8, 0.95)`) with `1px` bottom border, geometric hex brand mark, condensed `Oswald` title + `JetBrains Mono` subtitle, desktop hours (`09:00–20:00`), `44px` phone CTA pill, and a `2px` `#f97316` scroll-progress bar (`scaleX`) anchored to the bottom edge.

### Signature Component: Order-Sheet Calculator Terminal
- Combines 7 core service toggle rows, 6 unpriced extra filter chips, a 3-option segmented body-type radio bar (`#141820` active with `inset 0 -2px 0 #f97316`), a vehicle/time text field, and a live `ОТ X ₽` tabular summary that builds a pre-filled WhatsApp message.

## Do's and Don'ts

### Do:
- **Do** enforce `2px` sharp corners (`--radius-sharp`) and `1px` structural borders across every interactive surface.
- **Do** keep all prices, coordinates, phone numbers, and counters in `JetBrains Mono` with `.tabular` alignment.
- **Do** maintain `>=44px` minimum touch targets on every button, chip, tab, and link for one-handed mobile use.

### Don't:
- **Don't** add blurred drop shadows, glassmorphism cards, or `9999px` pill radii that break the brutalist-industrial tone.
- **Don't** invent prices for unpriced extra services (`химчистка салона`, `предпродажная подготовка`, etc.) or fabricate testimonials.
- **Don't** use generic emoji icons; use `1.8px`–`2px` square-cap geometric SVGs only.
