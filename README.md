# Arun's Portfolio

A modern, interactive portfolio showcasing AI engineering projects and competitive programming achievements.

## Features

- **Particle Head Hero**: Interactive 3D particle visualization built with three.js
- **Smooth Scroll**: Lenis smooth scrolling with GSAP ScrollTrigger animations
- **3D Tech Arsenal**: Rotating helix gallery showcasing technical skills
- **Responsive Design**: Fully responsive from mobile to desktop
- **Performance Optimized**: Lazy-loaded assets, transform-only animations, 60fps target

## Tech Stack

- **Framework**: React 19 + TypeScript + Vite
- **Styling**: CSS with CSS Variables
- **Animations**: GSAP + ScrollTrigger
- **3D**: three.js (particle head only)
- **Fonts**: Self-hosted via @fontsource (Instrument Serif, Inter, JetBrains Mono)

## Development

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint
npm run lint
```

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the repository in Vercel
3. Vercel will auto-detect Vite and deploy

Or use Vercel CLI:

```bash
npm i -g vercel
vercel
```

### Other Platforms

The project outputs a static build in the `dist/` folder. Deploy this folder to any static hosting service (Netlify, Cloudflare Pages, AWS S3, etc.).

## Content Management

All text, links, numbers, and project details are centralized in `src/content.ts`. Edit this file to update:

- Navigation links
- Hero text and quotes
- About section facts
- Project cards (title, description, links, tags, bullets)
- LeetCode statistics
- Technical arsenal tiles
- Contact links

## Project Structure

```
src/
├── components/       # React components (Nav, Hero, About, Projects, etc.)
├── hooks/           # Custom React hooks (useLenis, useReveal, useMagnetic)
├── lib/             # particle-head.js (do not modify)
├── styles/          # Global CSS and tokens
├── content.ts       # All content and data
├── App.tsx          # Main app component
└── main.tsx         # Entry point

public/
├── head/            # Particle head assets (depth, shade, mask images)
└── Arun_Resume.pdf  # Resume PDF
```

## Browser Support

- Modern browsers with ES6+ support
- Respects `prefers-reduced-motion` for accessibility
- Touch device detection for cursor visibility

## Performance Notes

- Main bundle: ~125 KB gzipped
- Particle head: ~131 KB gzipped, lazy-loaded after first paint
- One WebGL canvas (hero only), pauses when scrolled out of view
- Transform/opacity-only animations for 60fps
- Font files: preloaded with `font-display: swap`

## License

Personal portfolio project. All rights reserved.

## Contact

- Email: arun.here01@gmail.com
- LinkedIn: [arungill-1907-yo](https://www.linkedin.com/in/arungill-1907-yo/)
- GitHub: [Arunhere1907](https://github.com/Arunhere1907)
- LeetCode: [Arunhere_1907](https://leetcode.com/u/Arunhere_1907/)
