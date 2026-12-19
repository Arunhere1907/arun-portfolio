# REVISION 1 — polish pass on Arun's portfolio (read fully, execute end to end, no questions)

The site is built and running (Vite + React + TS + GSAP + Lenis + three). This is a **revision pass**. Re-read `reference/BUILD_INSTRUCTIONS.md` for context, but where this file differs, **this file wins**.
**Never modify** `src/lib/particle-head.js` or `public/head/*`. **Keep as is:** nav, scroll progress, cursor, About layout, sticky project cards, the spiral's scroll movement (the user loves it), reveal animations. Run `npm run build && npm run lint` after each numbered section and fix everything before moving on. Put every text, link, number and tile list in `src/content.ts`.

## 1. Home — new composition (replaces the giant centred ARUN)
- **Remove** the giant name behind the head and the `--name-shift` logic. The particle head stays centred, unobstructed, mounted exactly as before (same wrapper, `mountHead(el,{base:'/head/'})`). Do **not** transform/offset the head wrapper (cursor mapping assumes it fills the viewport).
- **Bottom-left stack** (left padding = nav's left padding, bottom ≈ 8vh), like the original particle page's headline:
  1. Small mono label above: `AI ENGINEER · IIIT VADODARA` (stone colour, letter-spaced).
  2. **"Arun"** in Instrument Serif, mixed case, `font-size: clamp(88px, 13vw, 220px)`, line-height .85, letter-spacing -0.03em, colour = bone white. Big and clearly readable.
  3. Quote under it in Instrument Serif, `clamp(22px, 2.6vw, 40px)`, max-width ~14ch per line so it wraps to 2 lines: **"Trained on curiosity, *rendered* in light."** (italic sand on the word "rendered"). Keep alternates in `content.ts`: "Carved in code, *rendered* in light" · "Every epoch, a little less *noise*" · "Learned from *data*, shaped by light".
- Entrance: name and quote reveal line-by-line (mask slide-up, 0.9s, ease `cubic-bezier(.16,1,.3,1)`), head fades in after.
- Keep the bottom-right detail line and the top-right label. If the name and head touch at some widths, the **head canvas stays above** the text so particles can drift over the letters (depth), and text must stay readable at 1280, 1440, 1920 and 390px wide.
- Subtle warm radial glow (sand at ~6% opacity) behind the head so it separates from the black.

## 2. Palette v2 + section rhythm (the single flat sand looked muddy full-screen)
Update `tokens.css`:
- `--black:#0a0a0a; --ink:#14110d` (text on light, never pure black); `--card:#15120e` with border `rgba(216,195,160,.14)`.
- `--parchment:#ece2cc` (**full-bleed sand backgrounds**), `--sand:#d8c3a0` (chips, cards, hover fills, marquee text), `--sand-deep:#b99d72` (dividers, borders on light), `--bone:#f4efe6`.
- `--bronze:#b8793a` as the **one** small warm accent on light sections (numbers' underline, active states, link hover). Text on light: `--ink` primary, `#6b5d47` secondary (check contrast ≥ 4.5:1).
- Section rhythm: Home black → About **parchment** → Projects black → Stats **bone white** (clean, high contrast, big ink numbers with a bronze hairline) → Arsenal black → Contact **parchment**. Give each light section a very subtle top-to-bottom gradient (parchment → 3% deeper) and the grain overlay on top.
- Dark sections: warm black with a faint sand radial glow, cards in `--card`. Keep the rounded 48px "sheet" top edges.

## 3. Contact — fix hover bug and shrink everything
**Bug:** hovering a row throws the whole row (e.g. LeetCode) off-screen left with its hairline stretching out of the viewport, because the magnetic effect is applied to a full-width element with unclamped offsets.
- Remove the magnetic effect from rows. Rows get `position:relative; overflow:hidden`.
- Hover = label `translateX(12px)`, arrow `translateX(8px)` and rotate -45°, hairline is an absolutely positioned `::after` (width 100%) animating `transform: scaleX(0→1)` with `transform-origin:left`. All `transform`-only, 0.5s ease-out.
- Magnetic only on small round/pill buttons (Resume, a back-to-top button), clamp pull to ±10px, reset on `pointerleave`.
- **Scale down:** heading "Let's *talk*." → `clamp(56px, 9vw, 140px)`. Rows: label `clamp(26px, 3.2vw, 44px)`, vertical padding `clamp(16px, 2vw, 26px)`, so five rows fit comfortably in one viewport with the heading. Right side of each row shows the handle/short URL in mono small text. Footer compact.

## 4. Technical Arsenal — longer spiral, readable mid-left, more tiles
Keep the existing look and movement. **Tiles stay the current rounded pill/rect cards with text (not image squares).** Changes:
1. **Longer helix:** the strand should extend beyond the top and bottom of the viewport (total height ≈ 2.3× viewport), ~3 visible turns, pitch larger, so it reads as one long spiral. Increase tile count to ~32 (list below) and pin length to ~500vh so it doesn't feel rushed. Tiles wrap seamlessly top → bottom as before.
2. **Fix mirrored text:** back-side tiles currently show mirrored labels. Make tiles **billboards**: set `backface-visibility:hidden` and counter-rotate so text always reads left-to-right (`rotateY(-a * 0.2)` max tilt ≈ 14° for a 3D feel). Back-strand tiles are just smaller and dimmer, never mirrored.
3. **Readable zone mid-left:** labels are currently crisp only at the bottom. Add a *focus zone* centred at `fx = -0.18·vw, fy = 0` (left of centre, mid-height). Per tile compute `focus = exp(-(((x-fx)/(0.30·vw))² + (y/(0.30·vh))²))`, `zf = (z/R+1)/2`, then `opacity = clamp(0.10 + 0.90·zf·(0.30+0.70·focus))`, `scale = 0.55 + 0.55·zf·(0.6+0.4·focus)`. Result: tiles passing through the mid-left of the strand are large, bright and fully legible (label + tiny category line in mono under it, e.g. "LANGUAGE", "AI", "TOOLS"); everything else fades and shrinks. Shift the helix centre ~8vw to the left so the front strand sweeps through that zone. Do **not** animate `filter`/blur.
4. Still one `onUpdate` per frame via `gsap.quickSetter`; no layout reads; verify 60 fps with 4× CPU throttle. Mobile: ~16 tiles, smaller radius. Reduced-motion: static wrapped grid.
5. Heading "Technical *arsenal*" stays at top; keep it above the tiles (z-index) and add a short mono caption "scroll — the spiral turns with you".
**Tile list (edit in `content.ts`, category in brackets):** C, C++, Python, JavaScript, TypeScript, HTML/CSS, SQL [Language]; React, Vite, Node.js, Three.js, GSAP, Electron, WebSockets [Web]; Gemini API, OpenAI API, MCP, LLM Agents, Prompt Engineering, Machine Learning [AI]; SQLite, PostgreSQL [Data]; Git, GitHub, Linux, Vercel [Tools]; DSA, Competitive Programming, Operating Systems (xv6), CTFs [Core].

## 5. UI/UX pro pass (apply across the site)
- **System:** 8-pt spacing scale, a modular type scale (display / h2 / lead / body / mono-label), one easing `cubic-bezier(.16,1,.3,1)`, durations 0.3s (hover) / 0.6–0.9s (reveal). Consistent section padding `clamp(80px, 12vh, 160px)` and a small mono section index in each header (`01 — About`, `02 — Projects`, …).
- **Stats (bone white):** currently sparse and left-heavy. Lay out as a 4×2 grid of bordered cells (1px `--sand-deep` hairlines), big serif numbers in `--ink`, mono caption underneath, bronze hairline that draws in on count-up. Keep the LeetCode button and the marquees; tighten vertical whitespace.
- **About:** left column is empty under the statement. Add a short supporting paragraph (2–3 lines) and a secondary "Download resume ↓" link to balance the layout.
- **Projects:** verify card padding, tag chips, button hierarchy (primary solid sand, secondary outline), and that the cursor shows "View" over cards; add keyboard focus rings.
- **Micro-interactions:** link underline draws left → right; buttons have a 2px lift on hover; focus-visible ring in sand/bronze everywhere; cursor ring grows on interactive elements; `::selection` in sand.
- **Accessibility/perf:** colour contrast AA on every text/background pair, no layout shift on font load, `prefers-reduced-motion` respected, no horizontal overflow at 320–2560px.

## 6. Finish
`npm run build` and `npm run lint` must pass. Then output a short summary: what changed per section, any `TODO`, and what I should eyeball in the browser (Home composition, contact hover, spiral readability at mid-left).
