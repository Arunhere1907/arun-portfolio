import { useEffect, useRef } from 'react';
import { about } from '../content';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './About.css';

gsap.registerPlugin(ScrollTrigger);

export function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const ctx = gsap.context(() => {
      // Heading reveal
      const headingLines = sectionRef.current!.querySelectorAll('.about-heading .reveal-line');
      gsap.fromTo(
        headingLines,
        { y: '100%', opacity: 0 },
        {
          y: '0%',
          opacity: 1,
          duration: 1,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.about-heading',
            start: 'top 75%',
            once: true,
          },
        }
      );

      // Facts reveal with divider animation
      const facts = sectionRef.current!.querySelectorAll('.about-fact');
      facts.forEach((fact) => {
        const divider = fact.querySelector('.about-fact-divider');
        gsap.fromTo(
          fact,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: fact,
              start: 'top 85%',
              once: true,
            },
          }
        );
        if (divider) {
          gsap.fromTo(
            divider,
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: 1,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: fact,
                start: 'top 85%',
                once: true,
              },
              delay: 0.2,
            }
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="about">
      <div className="about-content">
        <div className="about-left">
          <h2 className="about-heading reveal-wrapper">
            <span className="reveal-line">{about.heading.text}</span>
            <span className="reveal-line">
              <em>{about.heading.em}</em>
              {about.heading.rest}
            </span>
          </h2>
          <p className="about-supporting">{about.supportingText}</p>
          <a
            href={about.resumeLink.href}
            download
            className="about-resume-link"
          >
            {about.resumeLink.label}
          </a>
        </div>

        <div className="about-right">
          {about.facts.map((fact) => (
            <div key={fact.index} className="about-fact">
              <div className="about-fact-header">
                <span className="about-fact-index">{fact.index}</span>
                <span className="about-fact-label">{fact.label}</span>
              </div>
              <div className="about-fact-divider" />
              <p className="about-fact-value">{fact.value}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="about-marquee">
        <div className="about-marquee-content">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="about-marquee-track">
              {about.marqueeWords.map((word, j) => (
                <span key={j} className="about-marquee-word">
                  {word}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
