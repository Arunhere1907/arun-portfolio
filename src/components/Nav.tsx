import { useEffect, useRef, useState } from 'react';
import { nav } from '../content';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Nav.css';

gsap.registerPlugin(ScrollTrigger);

export function Nav() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const underlineRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ids = ['home', 'about', 'projects', 'stats', 'arsenal', 'contact'];

    function pickActive() {
      const line = window.innerHeight * 0.35;
      let active = 'home'; // default must be home
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) active = id;
      }
      return active;
    }

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Update active section
      const newActive = pickActive();
      setActiveSection((prev) => (prev !== newActive ? newActive : prev));
    };

    // rAF-throttled scroll handler
    let rafId: number | null = null;
    const onScroll = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(() => {
          handleScroll();
          rafId = null;
        });
      }
    };

    // Initial check
    handleScroll();

    // Listen to Lenis scroll event if available
    const lenis = (window as typeof window & { lenis?: { on: (event: string, cb: () => void) => void; off: (event: string, cb: () => void) => void } }).lenis;
    if (lenis) {
      lenis.on('scroll', onScroll);
    } else {
      window.addEventListener('scroll', onScroll, { passive: true });
    }

    // Listen to resize
    window.addEventListener('resize', handleScroll);

    // Listen to ScrollTrigger refresh
    const refreshHandler = () => handleScroll();
    ScrollTrigger.addEventListener('refresh', refreshHandler);

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      if (lenis) {
        lenis.off('scroll', onScroll);
      } else {
        window.removeEventListener('scroll', onScroll);
      }
      window.removeEventListener('resize', handleScroll);
      ScrollTrigger.removeEventListener('refresh', refreshHandler);
    };
  }, []);

  useEffect(() => {
    const updateUnderline = () => {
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
    };

    updateUnderline();

    // Re-measure on resize
    window.addEventListener('resize', updateUnderline);

    // Re-measure after fonts are ready
    document.fonts.ready.then(updateUnderline);

    return () => {
      window.removeEventListener('resize', updateUnderline);
    };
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
