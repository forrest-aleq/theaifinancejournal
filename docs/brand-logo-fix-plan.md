# AIFJ Brand Logos Fix Plan

This document outlines precise fixes to align the AI Finance Journal (AIFJ) wordmark, monogram, and iconography with the finalized brand rules and WSJ-like editorial discipline, while preserving the AP-like mobile icon vibe you prefer.

## Executive Summary
- __Primary issues__: brand code mismatch (AiFW vs AIFJ), red used inside the identity, mixed case emphasis, arbitrary underline, loose tracking/kerning at small sizes, stroke-weight fragility, and cross-page inconsistencies.
- __Approach__: keep the blocky, high-contrast monogram vibe; enforce AIFJ code and no-red-in-identity; standardize size/spacing; ensure small-size reliability; unify references across the system.

## Observed Issues (Foundations)
File: `app/foundations/page.tsx`

- __Brand code mismatch__: Terminal block monogram shows `A i FW` (lowercase i) instead of `AIFJ`.
- __Red inside identity__: Red "i" and red underline conflict with rule "red reserved for CTAs/alerts".
- __Mixed case micro-accent__: Lowercase "i" over-emphasizes one letter, reducing institutional tone.
- __Arbitrary underline__: Red rule set to `w-4/5`; not optically aligned to glyph widths or a grid.
- __Wordmark spacing__: All-caps display with wide tracking risks looking too airy at normal sizes.
- __Stroke weight at small sizes__: Thin Playfair strokes degrade in favicons / small avatars without a weight fallback.
- __No declared primary__: Multiple monogram renderings with no single “primary” invites inconsistent usage.
- __Cross-page mismatch__: Foundations shows AiFW marks while brand assets and metadata are AIFJ.

## Brand Rules to Uphold
- __Short code__: Always `AIFJ` (never AIFW or AiFW).
- __Red usage__: Do not use red in identity marks; reserve for CTAs/alerts only.
- __Typography__: 
  - Wordmark: Playfair Display (display) for masthead/wordmark at larger sizes.
  - Monogram: Solid sans (GT America or system sans) at small/app sizes for legibility.
- __Colorways__: Identity in one color (ink-black or authority-navy) on light; inverse on dark.
- __Scalability__: Provide small-size variants or weight fallbacks to survive at 16–32px.
- __Consistency__: One primary monogram; variants only by colorway, not construction.

## Fix Plan by Asset

### 1) Wordmark (AI FINANCE JOURNAL)
- __Keep design intent__: All-caps Playfair wordmark.
- __Tracking & kerning__: Reduce tracking slightly; audit pairs (AI, IF, FI, UR, RN, AL) for optical balance.
- __Sizes__: Define S/M/L and min size (px) for web and print; specify line-height and spacing.
- __Inverse variant__: Provide an inverse (paper-white on navy/black) SVG for dark headers.
- __Clear space__: At least 1× cap-height padding on all sides.
- __Exports__: SVG (primary), PDF (print), PNG @2x/@3x for quick usage.

Implementation notes:
- Reference text on Foundations uses `font-display` + `tracking-widest`. For accurate kerning, preview SVG on the Brand page (already supported via asset link).

### 2) Monogram (Primary App/Icon Mark)
- __Construction__: All-caps `AIFJ`, centered in a solid block (navy or black).
- __No red__: Remove colored letters and underline from identity.
- __Grid__: 1:1 square with 12–16% internal safe area.
- __Small sizes__: Pixel-fit at 16px, 24px, 32px; test clarity of each letter.
- __Colorways__: 
  - Light context: navy block + paper-white letters.
  - Dark context: black block + paper-white letters.
- __Exports__: `app/icon.svg` (web favicon) and a downloadable `public/brand/aifj-monogram.svg`.

Implementation notes:
- In `app/foundations/page.tsx`, update the “Terminal Block Monogram” sample to `AIFJ`, remove red span and underline, ensure consistent block sizes.

### 3) Terminal Block Monogram (Foundations Samples)
- __Before__ (simplified):
  - `A<span className="text-signal-red">i</span>FW` and a red underline `bg-signal-red w-4/5`.
- __After__:
  - `AIFJ` (all-caps), no red span.
  - Remove underline entirely (or replace with a 1px hairline in the same mark color if needed).
  - Maintain two tiles: terminal-black and authority-navy backgrounds with paper-white type.

### 4) Favicon / App Icon
- __Web__: Keep `app/icon.svg` as all-caps `AIFJ` in a navy block (already reverted).
- __Manifest__: `app/manifest.ts` icons should reference `aifj-monogram.svg` (already reverted).
- __Maskable__: Use square safe area padding; avoid shadows/gradients.

## Code Changes (Targeted)
- __Foundations monogram cards__ (`app/foundations/page.tsx`):
  - Replace `A<span className="text-signal-red">i</span>FW` with `AIFJ`.
  - Remove the red underline block (the `div` with `bg-signal-red w-4/5 mt-2`).
  - Ensure both tiles retain background tokens and typography classes.
- __Wordmark preview__ (`app/brand/page.tsx`):
  - Keep current “text preview” for narrative; also allow viewing `aifj-wordmark.svg` for kerning-accurate rendition.
- __Assets__ (`public/brand/`):
  - Ensure `aifj-wordmark.svg` and `aifj-monogram.svg` are the canonical files.
  - Keep file names stable; avoid multiple near-duplicates.
- __Config__ (`config/site.ts`):
  - Confirm `siteShortName: "AIFJ"` is used consistently in nav and metadata.

## Acceptance Criteria
- __Identity__: No red inside marks; only ink-black/authority-navy or inverse.
- __Code__: All visible samples across Foundations/Brand pages reflect `AIFJ`.
- __Legibility__: Monogram letters remain distinguishable at 16/24/32px.
- __Consistency__: A single primary monogram is defined and referenced everywhere.
- __Docs__: Brand page communicates clear-space, sizes, and colorways; Foundations shows corrected samples.

## Deliverables
- Updated Foundations monogram samples in `app/foundations/page.tsx`.
- Verified canonical assets: `public/brand/aifj-wordmark.svg`, `public/brand/aifj-monogram.svg`.
- Optional: Add an “Inverse Wordmark” asset.
- Documentation updates on `app/brand/page.tsx` (guidance + asset links).

## Rollout Steps
1. Make targeted edits in `app/foundations/page.tsx` to correct monogram cards.
2. Validate icon/manifest linkage in `app/icon.svg` and `app/manifest.ts` (already aligned).
3. Preview on `/brand` and `/foundations` at multiple viewport sizes (16/24/32px checks for monogram).
4. Remove any lingering red identity accents and AiFW references if found.
5. Ship after visual QA.

## Visual QA Checklist
- __AIFJ code everywhere__ (nav, foundations, brand assets).
- __No red accents__ in identity samples.
- __Wordmark__ spacing comfortable at body/header sizes; SVG displays correct kerning.
- __Monogram__ legible down to 16px; no glyph merges.
- __Color tokens__ match `globals.css` definitions.

---
If you want, I can implement only the Foundations-page fixes first (safe, low-touch), leaving assets and brand page unchanged.
