---
name: verify-site
description: >-
  Run end-to-end static build, asset contract validation, and local Playwright
  browser verification for xmds-courier across desktop and 375px mobile
  viewports. Use this skill before closing any UI, layout, routing, or asset
  task to prove the site works with observable evidence.
---

# Site Verification Runbook — `xmds-courier`

Follow this runbook to verify every UI or architecture change before committing
or declaring a task done (`AGENTS.md` Rule #4: Prove It Works).

## Steps

1. **Run static asset contract, TypeScript/Astro check, and static build**:
   ```powershell
   npm run verify
   ```
   Confirm:
   - `verify:assets` reports `PASS` (Zod schema valid, 4 canonical placeholder SVGs exact, 0 forbidden raw `<img>` or hardcoded `/placeholders/` / R2 URLs, all `<GameAsset id="..." />` present in `assets-manifest.json`).
   - `astro check` reports `0 errors` and `0 warnings`.
   - `astro build` completes in `output: "static"` mode.

2. **Start local static preview server**:
   ```powershell
   npm run preview -- --host 127.0.0.1 --port 4321
   ```
   Run this as a background daemon and ensure you stop it after verification finishes.

3. **Execute Playwright automated site checks**:
   ```powershell
   npm run verify:site
   ```
   [verify_site.mjs](../../../scripts/verify_site.mjs) verifies:
   - **Dual-world integrity**: `memorial` pages (`/`, `/characters`, `/story`, `/story/animation`) render `#FFFFFF` canvas + `color-scheme: only light`; `nocturnal` pages (`/units`, `/guide`, `/coop`) render dark `#111317` canvas + `color-scheme: dark`.
   - **Force-dark protection & brand hygiene**: `<meta name="darkreader-lock">` present, footer contains `原・消滅都市小粉絲`, and zero forbidden public sensitive terms (`私服`).
   - **Interactive islands**:
     - `/characters`: Faction tabs, CV badge, Next button, Keyboard `ArrowRight`, thumbnail selection, and OST trigger.
     - `/story` & `/story/animation`: Spoiler Guard blur/unlock, glossary popover, and all 12 rescued Director Shimoda letters.
     - `/guide`: JP UI cheatsheet, 4 rescued legacy guides, and `localStorage` checklist persistence across reload.
   - **Cross-world `transition:persist`**: Opening the bottom `#171717` Spotify OST bar, collapsing it, and navigating across layouts preserves the exact same iframe DOM node (`sameIframeNode === true`) with zero remount.
   - **375px Mobile Zero-Overflow**: All 7 routes pass `scrollWidth <= innerWidth` (`0px` horizontal overflow) and `brokenImgs === 0`.

4. **Stop the preview daemon and report exact measured numbers** (never claim success based on `npm run build` alone).
