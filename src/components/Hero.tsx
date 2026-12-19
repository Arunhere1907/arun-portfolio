import { useEffect, useRef, useState } from 'react';
import { hero } from '../content';
import gsap from 'gsap';
import './Hero.css';

export function Hero() {
  const canvasWrapRef = useRef<HTMLDivElement>(null);
  const textStackRef = useRef<HTMLDivElement>(null);
  const [headLoaded, setHeadLoaded] = useState(false);
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }

    let dispose: (() => void) | undefined;
    let dead = false;

    const loadHead = async () => {
      try {
        const { mountHead } = await import('../lib/particle-head.js');
        if (canvasWrapRef.current && !dead) {
          const d = await mountHead(canvasWrapRef.current, { base: '/head/' });
          if (dead) {
            d();
          } else {
            dispose = d;
            setHeadLoaded(true);
          }
        }
      } catch (error) {
        console.error('Failed to load particle head:', error);
      }
    };

    // Load head after a slight delay to let initial paint happen
    const timer = setTimeout(loadHead, 100);

    return () => {
      clearTimeout(timer);
      dead = true;
      dispose?.();
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!textStackRef.current) return;

    const ctx = gsap.context(() => {
      const lines = textStackRef.current!.querySelectorAll('.reveal-line');
      
      gsap.fromTo(
        lines,
        { y: '100%', opacity: 0 },
        {
          y: '0%',
          opacity: 1,
          duration: 0.9,
          stagger: 0.12,
          ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
          delay: 0.2,
        }
      );
    }, textStackRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="home" className="hero">
      <div
        ref={canvasWrapRef}
        className={`hero-canvas ${headLoaded ? 'loaded' : ''}`}
        style={{
          backgroundImage: prefersReducedMotion ? 'url(/head/hero-static.jpg)' : 'none',
          backgroundSize: 'contain',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      />

      <div className="hero-glow" />

      <div className="hero-top-label">{hero.topLabel}</div>

      <div ref={textStackRef} className="hero-text-stack">
        <div className="hero-label reveal-wrapper">
          <span className="reveal-line">{hero.topLabel}</span>
        </div>
        <h1 className="hero-name reveal-wrapper">
          <span className="reveal-line">{hero.name}</span>
        </h1>
        <div className="hero-quote reveal-wrapper">
          <span className="reveal-line">
            {hero.quote.text}
            <em>{hero.quote.em}</em>
            {hero.quote.rest}
          </span>
        </div>
      </div>

      <div className="hero-detail">{hero.detail}</div>

      <div className="hero-scroll-hint">
        <div className="hero-scroll-line" />
      </div>
    </section>
  );
}
