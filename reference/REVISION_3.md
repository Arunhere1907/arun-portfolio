# REVISION 3 — replace the Technical Arsenal with a TRUE 3D helix (final fix)

Only the Arsenal section changes. Everything else is approved and **must not change**: Home, About, Projects, Stats, Contact, nav, cursor, palette, marquees, copy, `src/lib/particle-head.js`, `public/head/*`.

## Read this first
The previous spirals failed because the 3D was built from scattered rotations and several scroll drivers. I have written the replacement myself and **tested it in a real Chromium browser** with the real React + GSAP + ScrollTrigger component: exactly one ScrollTrigger, no console errors, pin length exactly 2.5 screens, correct at 1440×900 and 390×844. **Do not rewrite, simplify or "improve" it. Do not flatten it to 2D.** Your job is to delete the old spiral and install these three files.

## Provided files (in `reference/revision3/`)
- `helix.ts` → copy to `src/lib/helix.ts` (the 3D maths + CSS perspective; formulas documented at the top).
- `Arsenal.tsx` → copy to `src/components/Arsenal.tsx` (React section, one ScrollTrigger pin, calls `createHelix`).
- `Arsenal.css` → copy to `src/components/Arsenal.css` (stage, helix, two-sided tiles).

## Steps
1. **Remove the old spiral completely:** old Arsenal component, all its CSS (`.arsenal*`, `.spiral*`, tile/helix styles), any hook only it used, and every ScrollTrigger / `gsap.quickSetter` / tween / scroll listener that touches the tiles. Search for `perspective`, `preserve-3d`, `rotateY`, `quickSetter`, `spiral`, `helix` and remove only what belongs to the old spiral. The section must have **no manual tall height** (no `500vh` etc.).
2. Copy the three files in as listed above, **unchanged**.
3. Render `<Arsenal tiles={arsenalTiles} />` where the old section was. `arsenalTiles` is a **module-level constant** in `src/content.ts` typed `ArsenalTile[]` (`{ label: string; cat: string }`). Reuse the existing ~32 tiles and categories. Keep `id="arsenal"` on the section so nav highlighting and links still work. Keep the existing Lenis ↔ ScrollTrigger sync.
4. If the pin spacer makes a gap or overlap with the following Contact section, fix it **only** with spacing at that boundary.
5. `npm run build` and `npm run lint` must pass without editing the provided logic (a narrow `eslint-disable` line is acceptable if truly needed).

## How the 3D works (so you do not break it)
- `.arsenal__stage` has CSS **perspective** (set from JS) and clips overflow. Inside it, `.arsenal__helix` has `transform-style: preserve-3d` and a slight `rotateX(-12deg)` so the orbit reads as ellipses.
- Every tile is a **two-sided card** on a cylinder: `transform: translate3d(x,y,z) rotateY(a)`, with a front face and a back face (`rotateY(180deg)`, both `backface-visibility: hidden`) so labels read correctly from every angle and are never mirrored.
- Tiles all ride one fixed helix and climb from the bottom to the top as the user scrolls down; reversing scroll reverses the motion.

## Hard rules (each one breaks the 3D if violated)
- **Never** put `overflow`, `opacity`, `filter`, `mix-blend-mode`, `clip-path` or `will-change` on `.arsenal__helix` or `.arsenal__tile` (they flatten `preserve-3d`). Opacity is set only on the **faces** (the code does this). Overflow clipping stays on the stage/section only.
- No `transition`/CSS animation on the tiles; no random values; no extra lerp/easing; no `scrub: 1` (Lenis already smooths).
- Exactly one ScrollTrigger with id `spiral` (`ScrollTrigger.getById('spiral')`); nothing else writes to the tiles.
- No layout reads per frame (`getBoundingClientRect` only inside `measure()` on refresh).
- Do not add wrappers between `stage → helix → tile → face`. Do not add `transform` to `.arsenal`/ancestors beyond what GSAP's pin adds.

## Acceptance (scroll slowly in the browser)
- Entering the section: only the heading "Technical *arsenal*" and the caption. Then tiles **rise from the bottom edge** in a **3D spiral**: a bright, larger front strand crossing a dimmer, smaller back strand, visible elliptical loops, cards turning edge-on at the sides, labels never mirrored.
- Tiles leave through the top; the section stays pinned about 2.5 screens, then releases into Contact. Scrolling up reverses the motion exactly.
- 60 fps (one `onUpdate`, writes only `transform`/`opacity`). Mobile (<760px) uses a smaller radius and tiles. Reduced-motion users get a plain wrapped grid.

## Tuning knobs (top of `helix.ts`; change only if I ask)
`TURNS` (2.5 loops), `SPREAD` (1.0, how much of the strand is filled at once), `STRAND_H` (1.5, helix height vs screen), `A0` (rotates where the front sits), `FACE` (1 = cards face straight outward; lower leans them toward the viewer). Scroll length: `PIN_LEN` in `Arsenal.tsx`. Camera tilt: `rotateX` in `Arsenal.css`.

## Final report
List files removed/changed, confirm each hard rule, and note anything you could not verify.
