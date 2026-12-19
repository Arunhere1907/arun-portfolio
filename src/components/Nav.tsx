import { useEffect, useRef, useState } from 'react';
import { nav } from '../content';
import gsap from 'gsap';
import './Nav.css';

export function Nav() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const underlineRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Update active section
      const sections = nav.links.map((link) => link.href.substring(1));
      for (let i = sections.length - 1; i >= 0; i--) {
        const element = document.getElementById(sections[i]);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 150) {
            setActiveSection(sections[i]);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const activeLink = navRef.current?.querySelector(`[href="#${activeSection}"]`) as HTMLElement;
    if (activeLink && underlineRef.current) {
      const left = activeLink.offsetLeft;
      const width = activeLink.offsetWidth;
      gsap.to(underlineRef.current, {
        x: left,
        width,
        duration: 0.3,
        ease: 'power2.out',
      });
    }
  }, [activeSection]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      const lenis = (window as typeof window & { lenis?: { scrollTo: (target: Element, options: { offset: number }) => void } }).lenis;
      if (lenis) {
        lenis.scrollTo(target, { offset: -80 });
      } else {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <nav ref={navRef} className={`nav ${isScrolled ? 'scrolled' : ''}`}>
      <div className="nav-content">
        <a href="#home" className="nav-wordmark" onClick={(e) => handleLinkClick(e, '#home')}>
          {nav.wordmark}
        </a>

        <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
          {nav.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={activeSection === link.href.substring(1) ? 'active' : ''}
              onClick={(e) => handleLinkClick(e, link.href)}
            >
              {link.label}
            </a>
          ))}
          <div ref={underlineRef} className="nav-underline" />
        </div>

        <a
          href={nav.resume.href}
          target="_blank"
          rel="noopener noreferrer"
          className="nav-resume"
        >
          {nav.resume.label}
        </a>

        <button
          className={`nav-toggle ${menuOpen ? 'open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </nav>
  );
}
