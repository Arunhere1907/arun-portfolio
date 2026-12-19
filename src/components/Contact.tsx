import { useEffect, useRef } from 'react';
import { contact } from '../content';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Contact.css';

gsap.registerPlugin(ScrollTrigger);

function ContactLink({ link }: { link: typeof contact.links[0] }) {
  return (
    <a
      href={link.href}
      target={link.href.startsWith('http') ? '_blank' : undefined}
      rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
      className="contact-link"
    >
      <span className="contact-link-label">{link.label}</span>
      <span className="contact-link-arrow">→</span>
    </a>
  );
}

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const ctx = gsap.context(() => {
      const headingLines = sectionRef.current!.querySelectorAll('.contact-heading .reveal-line');
      gsap.fromTo(
        headingLines,
        { y: '100%', opacity: 0 },
        {
          y: '0%',
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.contact-heading',
            start: 'top 75%',
            once: true,
          },
        }
      );

      const links = sectionRef.current!.querySelectorAll('.contact-link');
      gsap.fromTo(
        links,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.contact-links',
            start: 'top 80%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="contact" ref={sectionRef} className="contact">
      <div className="contact-content">
        <h2 className="contact-heading reveal-wrapper">
          <span className="reveal-line">
            {contact.heading.text}
            <em>{contact.heading.em}</em>
            {contact.heading.rest}
          </span>
        </h2>

        <div className="contact-links">
          {contact.links.map((link) => (
            <ContactLink key={link.href} link={link} />
          ))}
        </div>
      </div>
    </section>
  );
}
