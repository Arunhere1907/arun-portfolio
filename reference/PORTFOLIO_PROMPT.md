# BUILD PROMPT — Arun's portfolio (paste into Google AI Studio / Cursor / Antigravity)

You are a senior creative front-end engineer. Build a single-page portfolio for **Arun**. It must feel clean, slick and expensive, with rich scroll effects, and it must **never lag** (60 fps on a mid-range laptop and a mid-range phone).

## 0. Hard rules
1. **Stack:** Vite + React + TypeScript, GSAP + ScrollTrigger, Lenis (smooth scroll), three.js (only for the hero head). Plain CSS (CSS variables). No heavy UI libraries. Deploy target: Vercel.
2. **The particle head is already built and approved. DO NOT rewrite or "improve" it.** Use `src/lib/particle-head.js` and `public/head/*` exactly as provided (see section 4). Do not change its physics constants, point counts, shaders or shading.
3. Animate **only `transform` and `opacity`** (plus `clip-path` for wipes). Never animate width/height/top/left/box-shadow/filter blur on large areas.
4. One WebGL canvas in the whole site (the hero). It pauses itself when scrolled out of view.
5. Respect `prefers-reduced-motion`: no smooth scroll, no spiral motion, no scatter. Show the head as a static image (`/head/hero-static.jpg`, which I will add) and normal sections.
6. Lazy-load below-the-fold work. Fonts: `font-display: swap`, preload the display font. Target Lighthouse Performance ≥ 90, CLS ≈ 0.
7. Fully responsive (360px → 2560px). On touch devices disable the custom cursor.
8. Semantic HTML, keyboard focus styles, `aria-label`s on icon links, real `<a>` tags for all links, meaningful `<title>` and meta description, OG tags.

## 1. Design tokens
- Black `#0a0a0a`, ink `#111`, **sand** `#d8c3a0`, light sand `#ece0c8`, bone `#f4efe6`, stone `#8d867a`. The only accent colour is sand. No gradients except very subtle radial glows.
- Fonts: **Instrument Serif** for display (use an *italic* on one word per heading, e.g. "set in *stone*"), **Inter** (or Geist) for body, a mono (JetBrains Mono) for small labels/numbers.
- Display sizes use `clamp()`. Body 16–18px, line-height 1.55. Generous whitespace, 12-column grid, max content width 1280px.
- A static film-grain PNG overlay (fixed, `pointer-events:none`, opacity .06) over the whole site. It is one image, not a runtime effect.
- Sections alternate black → sand → black → sand → black → sand, and each sand section's top edge has a large rounded corner (48px) so it looks like a sheet sliding over the previous one (use `position: sticky`/negative margin overlap + ScrollTrigger, or a `clip-path` wipe).

## 2. Global UI
- **Nav (fixed, transparent → blur-free solid black on scroll):** left small wordmark "ARUN" (serif), links: **Home, About, Projects, Stats, Arsenal, Contact**, right: **Resume** pill button (links to `/Arun_Resume.pdf`, opens new tab). Active link underline slides between items. Note: label the first link **Home** (never "Hero"). Mobile: full-screen overlay menu with staggered link reveal.
- **Cursor (desktop only):** 8px sand dot + 36px trailing ring (lerped, via `transform`), ring grows over links/cards and shows "View" over project cards.
- **Smooth scroll:** Lenis synced to ScrollTrigger (`lenis.on('scroll', ScrollTrigger.update)`, `gsap.ticker.add(t => lenis.raf(t*1000))`, `gsap.ticker.lagSmoothing(0)`).
- **Scroll progress:** 2px sand line at the very top (scaleX).
- **Text reveals:** big headings split into lines (own tiny splitter, no paid plugin) and each line slides up from a `overflow:hidden` mask when it enters. Paragraphs fade+rise 24px.
- **Magnetic buttons:** primary buttons/links pull up to 10px toward the cursor and ease back.

## 3. Sections (in this order)

### 3.1 Home (black, 100vh, id="home")
Layered, back to front:
1. **Giant name "ARUN"** in Instrument Serif, uppercase, sand `#d8c3a0`, font-size ≈ `clamp(180px, 34vw, 560px)`, centred, letter-spacing -0.04em, line-height .8, `z-index:1`. Expose a CSS variable `--name-shift` (default `0`) to nudge it horizontally. **Composition requirement:** the particle head is centred and covers roughly the middle of the name, so the **A is clearly visible on the left, the R is ~80% hidden behind the head, and the U and N peek out on the right.** Tune `--name-shift`/font-size until that is true at 1440×900 and keep it responsive. Each letter rises in from below with a 0.08s stagger on load.
2. **Particle head canvas** (transparent background) above the name: `<div class="hero-canvas">` absolutely fills the hero, `z-index:2`, `pointer-events:none`. Mount with `mountHead(el, { base: '/head/' })`. Because the canvas is transparent, hovering the head scatters the particles and **reveals the name behind it**; when the cursor leaves, the particles settle back. That is the main effect. Do not add extra effects to the head.
3. **Subtle name parallax:** the letters move ≤ 12px opposite to the cursor (lerped, transform only).
4. **Bottom-left quote (serif, ~32px):** "Carved in code, *rendered* in light". Reveals line by line after the name.
5. **Bottom-right small detail (mono, 12px, stone colour, right-aligned, max-width 240px):** "52,000 points of light. Move through me and watch me come back."
6. Top-right under the nav: tiny mono label "B.Tech CSE (AI/ML) · IIIT Vadodara". Bottom centre: a "scroll" hint, a thin 1px line animating `scaleY`.
Optional alternative quote lines (keep them in one `content.ts` array, show the first only): "Every epoch, a little less *noise*" · "Learned from *data*, shaped by light" · "Loss decreasing. *Ambition* not."

### 3.2 About (sand, id="about")
Two columns. Left: large serif statement, e.g. "I build AI systems that *act*, not just answer." (reveals by line). Right: 4 short fact rows, each with a mono index (01–04) and a hairline divider that draws in:
- 01 — Studying: B.Tech CSE (AI/ML), IIIT Vadodara, batch 2025–2029
- 02 — Building: multi-agent pipelines, voice-controlled desktop AI, LLM tooling
- 03 — Competing: LeetCode Guardian (rating 2,142), top 1.28% globally
- 04 — Interested in: agentic AI, systems that keep a human in the loop
A small sand-on-black marquee of words (Agents · DSA · Gemini · MCP · C++ · Python) runs slowly under the section (CSS animation on `transform`, pause on hover).

### 3.3 Projects (black, id="projects") — exactly 2 cards
Heading: "Selected *work*". Cards stack and the second slides over the first as you scroll (sticky stacking). Each card: large number "01"/"02", title, one-line pitch, tag chips (mono), 3 bullets, buttons. Hover: a sand radial spotlight follows the cursor (CSS vars `--mx/--my` set in an rAF-throttled `pointermove`), and the card tilts ≤ 4° (transform).
1. **PTG Orchestrator** — "Pluggable Task Graph bug-fixing pipeline": a 3-agent AI system (Architect → Executor → Auditor) that decomposes a bug, patches the code and audits it.
   Tags: Multi-agent · MCP · Gemini · Vanilla JS. Bullets: Architect emits a typed JSON task graph; Executor reads/writes the workspace through a pluggable MCP layer; a Human-in-the-Loop gate shows a live side-by-side diff before any write, and the Auditor gives a PASS/FAIL security + logic verdict.
   Buttons: **GitHub** → https://github.com/Arunhere1907/ptg-orchestrator · **Live demo** → https://arunhere1907.github.io/ptg-orchestrator/
2. **ADVENT 2.0** — "A voice-controlled AI assistant for Windows": press Ctrl+Space and talk to your PC.
   Tags: Python · Electron · Gemini / GPT · WebSockets · Voice. Bullets: floating arc-reactor widget with chat panel and visual states; system automation, WhatsApp messaging/scheduling, screenshot analysis with vision AI; LeetCode stats, productivity reports and custom command learning.
   Buttons: **GitHub** → https://github.com/Arunhere1907/ADVENT-2.0 · (no live demo exists: show a non-clickable chip "Desktop app · runs locally" instead of a Live button).

### 3.4 Coding stats strip (sand, id="stats")
A full-width strip with a slow endless marquee on top and bottom (text: "LEETCODE · GUARDIAN · 2142 · C++ · DSA ·"), and between them a 4-column grid of big mono/serif numbers that **count up** once when scrolled into view (GSAP, `once:true`):
- **2,142** contest rating (Guardian) · **Top 1.28%** globally · **11,019** global rank · **33** contests
- **858** problems solved (Easy 271 · Medium 469 · Hard 118) · **12** badges · **1,285** submissions in the past year · **199** day max streak
Link tile "View LeetCode profile ↗" → https://leetcode.com/u/Arunhere_1907/ . Keep all numbers in `content.ts`. Do not invent any other stats.

### 3.5 Technical Arsenal (black, id="arsenal") — the spiral gallery
A pinned section (ScrollTrigger `pin:true`, `scrub`, about 300vh of scroll). A **3D helix of ~16 tech tiles** (glass-black cards with a hairline sand border, icon/wordmark + label) revolves around a vertical axis. **As the user scrolls down, the helix both rotates and flows from the top of the viewport to the bottom**, tiles wrap around so it is continuous.
Implementation (CSS 3D, no WebGL): container `perspective: 1200px`, tiles `position:absolute; transform-style:preserve-3d`. With scroll progress `p∈[0,1]`, for tile `i` of `N`: `a = i*0.62 + p*Math.PI*4`, `y = ((i/N + p) % 1) * 1.5 - 0.75` (in viewport-height units), `x = R*sin(a)`, `z = R*cos(a)` with `R ≈ 28vw`. Apply `translate3d(x, y, z) rotateY(a)`. `scale = 0.6 + 0.4*(z/R+1)/2`, `opacity = 0.15 + 0.85*(z/R+1)/2`, additionally fade to 0 within 12% of the top/bottom edges. Update all tiles **once per frame** from a single ScrollTrigger `onUpdate` (use `gsap.quickSetter`), `will-change: transform, opacity`. Front tiles are sharp and bright, back tiles small and dim. Heading over the centre: "Technical *arsenal*" (serif). Hovering a front tile lifts it 8px.
Tiles (edit freely in `content.ts`): C++, Python, JavaScript, TypeScript, HTML/CSS, Node.js, Electron, WebSockets, MCP, Gemini API, OpenAI API, SQLite, Git, GitHub, DSA, Prompt Engineering. On mobile use 10 tiles and a smaller radius. Reduced-motion: render a simple wrapped grid instead.

### 3.6 Contact (sand, id="contact")
Giant serif "Let's *talk*." (reveals). Below, a list of big link rows, each with a hairline that fills on hover and an arrow that slides (magnetic):
- Email → mailto:arun.here01@gmail.com
- LinkedIn → https://www.linkedin.com/in/arungill-1907-yo/
- GitHub → https://github.com/Arunhere1907
- LeetCode → https://leetcode.com/u/Arunhere_1907/
- Resume (PDF) → /Arun_Resume.pdf
Minimal footer: "© 2026 Arun · Built with code and light" and a "Back to top" link. All external links `target="_blank" rel="noopener noreferrer"`.

## 4. Particle head integration (copy exactly)
Files I'm giving you: `src/lib/particle-head.js`, `public/head/shade.jpg`, `public/head/depth.png`, `public/head/mask.png`, and `head-reference.html` (a self-contained working demo of the same head, for comparison only). `npm i three`.
```tsx
// Hero.tsx (client component; if using Next, load with dynamic(..., {ssr:false}))
useEffect(() => {
  let dispose: (() => void) | undefined, dead = false
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    import('../lib/particle-head.js').then(async ({ mountHead }) => {
      const d = await mountHead(canvasWrapRef.current!, { base: '/head/' })
      dead ? d() : (dispose = d)
    })
  }
  return () => { dead = true; dispose?.() }
}, [])
```
Notes: the images are read into canvases via `getImageData`, so they must be served from the **same origin** (the `public/` folder is fine; opening via `file://` will not work). The hero wrapper must be `position:relative; height:100vh; width:100vw`. The module listens to `window` pointer events, so the canvas itself can have `pointer-events:none` and the name/quote stay selectable. The head loads lazily after first paint; show the black hero + name immediately and fade the head in (opacity 0→1, 600ms) when `mountHead` resolves.

## 5. Performance checklist (verify before finishing)
- Only one `requestAnimationFrame` loop for the cursor, one for Lenis/GSAP ticker; the head has its own and pauses off-screen.
- No layout thrash (no reading layout inside scroll handlers). Use `ScrollTrigger.batch` for reveals.
- Images: only the 3 head images + grain; all `loading="lazy"` except what is above the fold. No video, no large libraries beyond those listed.
- Bundle: lazy-load three.js with the head; main JS < 150 KB gz excluding three.
- Test: DevTools Performance with 4× CPU throttle should hold ~60 fps while scrolling through the Arsenal spiral.

## 6. Deliverables
Complete project (`package.json`, `vite.config`, all components, `content.ts` holding every text/link/number above, global CSS tokens), a short README with `npm run dev / build` and Vercel deploy steps, and a list of any assumption you made. Ask me nothing; make sensible decisions and mark any placeholder clearly with `TODO`.
