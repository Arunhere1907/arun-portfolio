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
  const navLinksRef = useRef<HTMLDivElement>(null);
  const isFirstMount = useRef(true);

  // FIX 1: Active section logic
  useEffect(() => {
    const ids = ['home', 'about', 'projects', 'stats', 'arsenal', 'contact'];

    function pickActive() {
      const line = window.innerHeight * 0.35;
      let active = 'home';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) active = id;
      }
      return active;
    }

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Update active section only when it changes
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

    // Initial check on mount
    handleScroll();

    // Listen to Lenis scroll event if available, otherwise use window scroll
    const lenis = (window as typeof window & { lenis?: { on: (event: string, cb: () => void) => void; off: (event: string, cb: () => void) => void } }).lenis;
    
    // Always listen to window scroll as backup
    window.addEventListener('scroll', onScroll, { passive: true });
    
    if (lenis) {
      lenis.on('scroll', onScroll);
    }

    // Listen to resize
    window.addEventListener('resize', handleScroll);

    // Listen to ScrollTrigger refresh
    const refreshHandler = () => handleScroll();
    ScrollTrigger.addEventListener('refresh', refreshHandler);

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      if (lenis) {
        lenis.off('scroll', onScroll);
      }
      window.removeEventListener('resize', handleScroll);
      ScrollTrigger.removeEventListener('refresh', refreshHandler);
    };
  }, []);

  // FIX 2: Indicator measurement - runs when activeSection changes
  useEffect(() => {
    const container = navLinksRef.current;
    const indicator = underlineRef.current;
    if (!container || !indicator) return;

    const activeLink = container.querySelector(`[href="#${activeSection}"]`) as HTMLElement;
    if (!activeLink) return;

    const c = container.getBoundingClientRect();
    const l = activeLink.getBoundingClientRect();
    const x = l.left - c.left;
    const w = l.width;

    if (isFirstMount.current) {
      // First mount: set position instantly and show indicator
      gsap.set(indicator, { left: x, width: w, opacity: 1 });
      isFirstMount.current = false;
    } else {
      // Subsequent changes: animate with slide effect
      gsap.to(indicator, {
        left: x,
        width: w,
        duration: 0.3,
        ease: 'power2.out',
      });
    }
  }, [activeSection]);

  // Separate effect for handling resize and fonts - does NOT animate
  useEffect(() => {
    const container = navLinksRef.current;
    const indicator = underlineRef.current;
    if (!container || !indicator) return;

    const updatePosition = () => {
      const activeLink = container.querySelector(`[href="#${activeSection}"]`) as HTMLElement;
      if (!activeLink) return;

      const c = container.getBoundingClientRect();
      const l = activeLink.getBoundingClientRect();
      const x = l.left - c.left;
      const w = l.width;

      // Update position instantly without animation
      gsap.set(indicator, { left: x, width: w });
    };

    // Re-measure after fonts load
    document.fonts.ready.then(updatePosition);

    // Re-measure on window resize
    const resizeHandler = () => updatePosition();
    window.addEventListener('resize', resizeHandler);

    // Re-measure on ScrollTrigger refresh
    const refreshHandler = () => updatePosition();
    ScrollTrigger.addEventListener('refresh', refreshHandler);

    return () => {
      window.removeEventListener('resize', resizeHandler);
      ScrollTrigger.removeEventListener('refresh', refreshHandler);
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
    <nav className={`nav ${isScrolled ? 'scrolled' : ''}`}>
      <div className="nav-content">
        <a href="#home" className="nav-wordmark" onClick={(e) => handleLinkClick(e, '#home')}>
          {nav.wordmark}
        </a>

        <div ref={navLinksRef} className={`nav-links ${menuOpen ? 'open' : ''}`}>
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
          <div ref={underlineRef} className="nav-underline" style={{ opacity: 0 }} />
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
