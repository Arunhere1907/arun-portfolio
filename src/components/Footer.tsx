import { footer } from '../content';
import './Footer.css';

export function Footer() {
  const handleBackToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const lenis = (window as typeof window & { lenis?: { scrollTo: (target: number) => void } }).lenis;
    if (lenis) {
      lenis.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="footer">
      <div className="footer-content">
        <p className="footer-copyright">{footer.copyright}</p>
        <a href="#top" onClick={handleBackToTop} className="footer-back-to-top">
          {footer.backToTop}
        </a>
      </div>
    </footer>
  );
}
