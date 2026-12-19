import { useLayoutEffect, useRef } from 'react';
import { arsenal } from '../content';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Arsenal.css';

gsap.registerPlugin(ScrollTrigger);

export function Arsenal() {
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useLayoutEffect(() => {
    if (!sectionRef.current || !containerRef.current || prefersReducedMotion) {
      return;
    }

    const tiles = containerRef.current.querySelectorAll('.arsenal-tile');
    const N = tiles.length;
    const isMobile = window.innerWidth <= 768;
    const R = isMobile ? 25 : 28; // radius in vw
    const centerX = -8; // shift helix center left in vw
    const TURNS = 3; // integer for seamless wrap
    const CYCLES = 1; // one full cycle per scroll
    const H = 2.3; // height factor

    // Focus zone parameters (mid-left readable zone)
    const fx = -0.18 * (isMobile ? 50 : 100); // focus x in vw units
    const fy = 0; // focus y in vh units
    const sigmaX = 0.30 * (isMobile ? 50 : 100); // in vw
    const sigmaY = 0.30 * 100; // in vh

    const setters = Array.from(tiles).map((tile) => ({
      x: gsap.quickSetter(tile, 'x', 'vw'),
      y: gsap.quickSetter(tile, 'y', 'vh'),
      z: gsap.quickSetter(tile, 'z', 'vw'),
      rotateY: gsap.quickSetter(tile, 'rotateY', 'rad'),
      scale: gsap.quickSetter(tile, 'scale'),
      opacity: gsap.quickSetter(tile, 'opacity'),
    }));

    const frac = (t: number) => t - Math.floor(t);

    const updateTiles = (progress: number) => {
      tiles.forEach((_tile, i) => {
        const t = i / N + progress * CYCLES;
        const angle = 2 * Math.PI * TURNS * t;
        const verticalFraction = frac(t);
        const y = (verticalFraction - 0.5) * H; // -1.15 to 1.15 in vh units
        const x = centerX + R * Math.sin(angle);
        const z = R * Math.cos(angle);
        
        // Depth factor
        const zf = (z / R + 1) / 2; // 0 (back) to 1 (front)

        // Focus zone calculation (Gaussian)
        const dx = (x - fx) / sigmaX;
        const dy = (y * 100 - fy) / sigmaY;
        const focus = Math.exp(-(dx * dx + dy * dy));

        // Opacity and scale with focus zone
        const baseOpacity = 0.30 + 0.70 * zf;
        let opacity = baseOpacity * (0.6 + 0.4 * focus);
        const scale = 0.6 + 0.5 * zf;

        // Fade near edges (top/bottom 8%)
        const edgeFade = 0.08;
        if (verticalFraction < edgeFade) {
          opacity *= verticalFraction / edgeFade;
        } else if (verticalFraction > 1 - edgeFade) {
          opacity *= (1 - verticalFraction) / edgeFade;
        }

        // Billboard effect: counter-rotate to keep text readable
        const counterRotateY = -angle * 0.2; // Max ~14° tilt

        setters[i].x(x);
        setters[i].y(y * 100); // convert to vh
        setters[i].z(z);
        setters[i].rotateY(angle + counterRotateY);
        setters[i].scale(scale);
        setters[i].opacity(Math.max(0, Math.min(1, opacity)));
      });
    };

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        id: 'spiral',
        trigger: sectionRef.current,
        start: 'top top',
        end: '+=300%',
        pin: true,
        scrub: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          updateTiles(self.progress);
        },
      });

      // Initial position
      updateTiles(0);

      // Heading reveal
      const headingLines = sectionRef.current!.querySelectorAll('.arsenal-heading .reveal-line');
      gsap.fromTo(
        headingLines,
        { y: '100%', opacity: 0 },
        {
          y: '0%',
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          immediateRender: false,
          scrollTrigger: {
            trigger: '.arsenal-heading',
            start: 'top 75%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) {
    return (
      <section id="arsenal" ref={sectionRef} className="arsenal arsenal-static">
        <div className="arsenal-content">
          <h2 className="arsenal-heading">
            {arsenal.heading.text}
            <em>{arsenal.heading.em}</em>
          </h2>
          <div className="arsenal-grid">
            {arsenal.tiles.map((tile) => (
              <div key={tile.name} className="arsenal-tile-static">
                <div className="arsenal-tile-name">{tile.name}</div>
                <div className="arsenal-tile-cat">{tile.category}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  const tilesToRender = window.innerWidth <= 768 
    ? arsenal.tiles.slice(0, arsenal.mobileCount)
    : arsenal.tiles;

  return (
    <section id="arsenal" ref={sectionRef} className="arsenal">
      <div className="arsenal-content">
        <div className="arsenal-header">
          <h2 className="arsenal-heading reveal-wrapper">
            <span className="reveal-line">
              {arsenal.heading.text}
              <em>{arsenal.heading.em}</em>
            </span>
          </h2>
          <p className="arsenal-caption">{arsenal.caption}</p>
        </div>

        <div ref={containerRef} className="arsenal-spiral">
          {tilesToRender.map((tile) => (
            <div key={tile.name} className="arsenal-tile">
              <div className="arsenal-tile-content">
                <div className="arsenal-tile-name">{tile.name}</div>
                <div className="arsenal-tile-cat">{tile.category}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
