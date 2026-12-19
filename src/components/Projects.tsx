import { useEffect, useRef } from 'react';
import { projects } from '../content';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useMagnetic } from '../hooks/useMagnetic';
import './Projects.css';

gsap.registerPlugin(ScrollTrigger);

function ProjectCard({ project, index }: { project: typeof projects.items[0]; index: number }) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const githubRef = useMagnetic() as React.RefObject<HTMLAnchorElement>;
  const liveRef = useMagnetic() as React.RefObject<HTMLAnchorElement>;

  useEffect(() => {
    if (!cardRef.current || !wrapperRef.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const card = cardRef.current;
    const overlay = overlayRef.current;

    // Depth effect for first card when second card comes in
    if (index === 0 && overlay) {
      ScrollTrigger.create({
        trigger: wrapperRef.current!.nextElementSibling,
        start: 'top bottom',
        end: 'top top',
        scrub: true,
        onUpdate: (self) => {
          const progress = self.progress;
          gsap.set(card, { scale: 1 - progress * 0.06 });
          gsap.set(overlay, { opacity: progress * 0.45 });
        },
      });
    }

    // Spotlight hover effect
    const handleMouseMove = (e: MouseEvent) => {
      if (!spotlightRef.current) return;
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mx', `${x}px`);
      card.style.setProperty('--my', `${y}px`);
    };

    // Tilt effect
    const handleMouseMoveGlobal = (e: MouseEvent) => {
      const rect = card.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const deltaX = (e.clientX - centerX) / (rect.width / 2);
      const deltaY = (e.clientY - centerY) / (rect.height / 2);

      if (
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom
      ) {
        gsap.to(card, {
          rotateX: deltaY * -4,
          rotateY: deltaX * 4,
          duration: 0.5,
          ease: 'power2.out',
        });
      }
    };

    const handleMouseLeave = () => {
      gsap.to(card, {
        rotateX: 0,
        rotateY: 0,
        duration: 0.5,
        ease: 'power2.out',
      });
    };

    card.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousemove', handleMouseMoveGlobal);
    card.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      card.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousemove', handleMouseMoveGlobal);
      card.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [index]);

  return (
    <div ref={wrapperRef} className="project-card-wrapper">
      <div ref={cardRef} className="project-card">
        <div ref={overlayRef} className="project-overlay" />
        <div ref={spotlightRef} className="project-spotlight" />
        <div className="project-card-content">
          <div className="project-number">{project.number}</div>
          <h3 className="project-title">{project.title}</h3>
          <p className="project-pitch">{project.pitch}</p>
          <div className="project-tags">
            {project.tags.map((tag) => (
              <span key={tag} className="project-tag">
                {tag}
              </span>
            ))}
          </div>
          <ul className="project-bullets">
            {project.bullets.map((bullet, i) => (
              <li key={i}>{bullet}</li>
            ))}
          </ul>
          <div className="project-buttons">
            <a
              ref={githubRef}
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="project-button"
            >
              GitHub
            </a>
            {project.live ? (
              <a
                ref={liveRef}
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="project-button"
              >
                Live demo
              </a>
            ) : (
              <span className="project-chip">Desktop app · runs locally</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export function Projects() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const ctx = gsap.context(() => {
      const headingLines = sectionRef.current!.querySelectorAll('.projects-heading .reveal-line');
      gsap.fromTo(
        headingLines,
        { y: '100%', opacity: 0 },
        {
          y: '0%',
          opacity: 1,
          duration: 1,
          stagger: 0.1,
          ease: 'power3.out',
          immediateRender: false,
          scrollTrigger: {
            trigger: '.projects-heading',
            start: 'top 75%',
            once: true,
          },
        }
      );
    }, sectionRef);

    // Refresh ScrollTrigger on fonts load and resize
    const handleFontsLoad = () => {
      ScrollTrigger.refresh();
    };

    let resizeTimeout: ReturnType<typeof setTimeout>;
    const handleResize = () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        ScrollTrigger.refresh();
      }, 250);
    };

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(handleFontsLoad);
    }

    window.addEventListener('resize', handleResize);

    return () => {
      ctx.revert();
      clearTimeout(resizeTimeout);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <section id="projects" ref={sectionRef} className="projects">
      <div className="projects-content">
        <h2 className="projects-heading reveal-wrapper">
          <span className="reveal-line">
            {projects.heading.text}
            <em>{projects.heading.em}</em>
          </span>
        </h2>

        <div className="projects-stack">
          {projects.items.map((project, i) => (
            <ProjectCard key={project.number} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
