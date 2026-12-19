import { useEffect, useRef } from 'react';
import { stats } from '../content';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useMagnetic } from '../hooks/useMagnetic';
import './Stats.css';

gsap.registerPlugin(ScrollTrigger);

export function Stats() {
  const sectionRef = useRef<HTMLElement>(null);
  const linkRef = useMagnetic() as React.RefObject<HTMLAnchorElement>;

  useEffect(() => {
    if (!sectionRef.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const ctx = gsap.context(() => {
      const numbers = sectionRef.current!.querySelectorAll('.stats-number-value');
      
      numbers.forEach((el) => {
        const target = parseFloat(el.getAttribute('data-value') || '0');
        const obj = { value: 0 };
        const item = el.closest('.stats-item');

        gsap.to(obj, {
          value: target,
          duration: 2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 80%',
            once: true,
            onEnter: () => {
              if (item) item.classList.add('counted');
            },
          },
          onUpdate: () => {
            const formatted = target % 1 === 0 
              ? Math.round(obj.value).toLocaleString()
              : obj.value.toFixed(2);
            el.textContent = formatted;
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="stats" ref={sectionRef} className="stats">
      <div className="stats-marquee stats-marquee-top">
        <div className="stats-marquee-content">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="stats-marquee-track">
              {stats.marqueeText}
            </div>
          ))}
        </div>
      </div>

      <div className="stats-content">
        <div className="stats-heading">03 / Stats</div>
        <div className="stats-grid">
          <div className="stats-item">
            <div className="stats-number">
              <span className="stats-number-value" data-value="2142">0</span>
            </div>
            <div className="stats-label">contest rating (Guardian)</div>
          </div>

          <div className="stats-item">
            <div className="stats-number">
              <span>Top </span>
              <span className="stats-number-value" data-value="1.28">0</span>
              <span>%</span>
            </div>
            <div className="stats-label">globally</div>
          </div>

          <div className="stats-item">
            <div className="stats-number">
              <span className="stats-number-value" data-value="11019">0</span>
            </div>
            <div className="stats-label">global rank</div>
          </div>

          <div className="stats-item">
            <div className="stats-number">
              <span className="stats-number-value" data-value="33">0</span>
            </div>
            <div className="stats-label">contests</div>
          </div>

          <div className="stats-item">
            <div className="stats-number">
              <span className="stats-number-value" data-value="858">0</span>
            </div>
            <div className="stats-label">problems solved</div>
            <div className="stats-breakdown">
              Easy <span className="stats-number-value" data-value="271">0</span> · 
              Medium <span className="stats-number-value" data-value="469">0</span> · 
              Hard <span className="stats-number-value" data-value="118">0</span>
            </div>
          </div>

          <div className="stats-item">
            <div className="stats-number">
              <span className="stats-number-value" data-value="12">0</span>
            </div>
            <div className="stats-label">badges</div>
          </div>

          <div className="stats-item">
            <div className="stats-number">
              <span className="stats-number-value" data-value="1285">0</span>
            </div>
            <div className="stats-label">submissions in the past year</div>
          </div>

          <div className="stats-item">
            <div className="stats-number">
              <span className="stats-number-value" data-value="199">0</span>
            </div>
            <div className="stats-label">day max streak</div>
          </div>
        </div>

        <a
          ref={linkRef}
          href={stats.link.href}
          target="_blank"
          rel="noopener noreferrer"
          className="stats-link"
        >
          {stats.link.label}
        </a>
      </div>

      <div className="stats-marquee stats-marquee-bottom">
        <div className="stats-marquee-content">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="stats-marquee-track">
              {stats.marqueeText}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
