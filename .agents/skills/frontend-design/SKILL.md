---
name: frontend-design
description: >-
  Create distinctive, editorial-grade, production-ready frontend interfaces for
  xmds-courier (Shoumetsu Toshi archive and tools) without generic AI-slop
  aesthetics. Use this skill whenever designing or implementing UI layouts,
  pages, React Islands, Motion transitions, or styling in ShowcaseLayout or
  UtilityLayout.
---

# Frontend Design Craft — `xmds-courier`

Use this skill to craft bold, cohesive, brand-authentic UI that matches the
official *Shoumetsu Toshi* visual heritage while strictly preventing generic
SaaS / AI-slop templates.

## Mandatory Pre-Flight (Before Writing Any UI Code)

1. **Read `BRAND.md` and `src/styles/global.css` first** — treat them as the
   Single Source of Truth for copy, microcopy, Design Tokens, dual-world theme
   rules, and anti-slop guardrails.
2. **Identify the Layout & World (`data-world="memorial" | "nocturnal"`)**:
   - **ShowcaseLayout** (`/`, `/characters`, `/story` chapter openers):
     Full-bleed editorial canvas (`w-full`, never trap hero/transitions in a
     centered box container). Default world is `data-world="memorial"`
     (`color-scheme: only light`, `#FFFFFF` paper canvas, `#EAE8F2` gear watermark,
     diagonal slices with `1px–2px` white hairlines, vertical dusk-rose→lavender
     ribbon `#D99EAE → #AB8BC4`, `45deg` diamond rail indicators, `#171717` ink footer).
   - **UtilityLayout** (`/units/*`, `/guide/*`, `/tools/*`) and `?env=tutu_ps`:
     `data-world="nocturnal"` (`color-scheme: dark`, `#111317` asphalt canvas,
     `#181B20` panels, `#6CC4E0` rain-slick cyan accents, `#E5987B` thin horizon
     flare, `#F28FA9` heritage/private-server diff badge, `#F5F6F8` inverted quote strips).
   - **Browser Force-Dark Protection**: Include `<meta name="darkreader-lock" />`
     in Layout `<head>` and rely on `data-world` (`@custom-variant dark` maps to
     `[data-world="nocturnal"]`) — never `data-theme="light" | "dark"`.
   - **Persistent OST Shell**: Always anchored at `#171717` (`--ost-shell-*`)
     with `#F28FA9` progress accent so `transition:persist` never flickers
     across world transitions.
3. **Asset Contract**: Never emit raw `<img>` tags or hardcoded `/placeholders/`
   / R2 URLs. Every game visual must go through `<GameAsset id="..." />`.

## Design Craft Principles

1. **Sharp Architectural Geometry**:
   - Enforce `border-radius: 0px` (`rounded-none`) on all editorial sections,
     cards, portraits, dialogs, and layout frames.
   - Reserve `2px` (`--radius-control`) strictly for compact form controls,
     filter badges, and micro-widgets inside `UtilityLayout`.
   - Never use bubble/pill cards (`rounded-xl`, `rounded-2xl`, `rounded-3xl`).
2. **Editorial Typography & Rhythm**:
   - Pair high-contrast Mincho/Serif (`--font-serif-stack`) for hero headlines,
     chapter titles, vertical ribbons, and inverted quote strips with clean
     Traditional Chinese Sans (`--font-sans-stack`, `line-height: 1.65–1.8`)
     for body copy and `tabular-nums` Mono (`--font-mono-stack`) for unit IDs,
     CDs, and multipliers.
   - Use wide-tracked uppercase English micro-labels (`ARCHIVE INFORMATION`,
     `MIDNIGHT COURIER ARCHIVE // SHOUMETSU TOSHI`) as architectural dividers.
3. **Full-Bleed Composition & Contrast Safety**:
   - Let Hero visuals (`min-h-[92svh]`–`100svh`), diagonal dark slices, and
     edge-hugging watermarks bleed edge-to-edge while pinning reading columns
     to crisp central grids (`max-w-[840px]` for editorial specs).
   - Always apply `--hero-scrim` beneath text placed over bright photography or
     gradients to guarantee WCAG AA/AAA legibility.
   - Design responsive layouts intentionally down to `375px` mobile with `0px`
     horizontal overflow (`scrollWidth <= innerWidth`).
4. **Purposeful Motion (`motion/react`)**:
   - Choreograph high-impact transitions (character stage slide-in, diagonal
     reveals, staggered entry) rather than sprinkling generic hover bounce on
     every element.
   - Keep `ShowcaseLayout` animations smooth and GPU-composited (`transform`,
     `opacity`, `clip-path`) and respect `prefers-reduced-motion`.
5. **Anti-Slop Guardrails (Hard Prohibitions)**:
   - No high-saturation AI purple/indigo-to-cyan/fuchsia gradients
     (`from-indigo-500 to-purple-600`, etc.).
   - No blurry neon `text-shadow` or glowing neon card outlines.
   - No generic `shadcn/ui` card grids inside `ShowcaseLayout` (limit
     `shadcn/ui` primitives strictly to interactive controls inside
     `UtilityLayout`, bound to `src/styles/global.css` tokens via `src/lib/cn.ts`).
   - Do not invent a user-facing sun/moon dark-mode toggle or read
     `prefers-color-scheme`; world theme switches solely by route purpose and
     `?env=tutu_ps`.

## Verification Checklist (Prove It Works)

Before closing any UI task:
1. Run `npm run verify` (`verify:assets` + `astro check` + `astro build`).
2. Inspect desktop and `375px` mobile viewports in live preview:
   - `0px` horizontal overflow (`scrollWidth <= innerWidth`).
   - `0` console errors and `0` broken images (`complete && naturalWidth > 0`).
   - Cross-page `<ClientRouter />` navigation preserves `transition:persist`
     OST shell state with zero visual flicker.
