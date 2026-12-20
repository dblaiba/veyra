import { useEffect, useRef, useState } from 'react';
import Container from './Container.jsx';
import Logo from './Logo.jsx';
import { navLinks } from '../data/content.js';
import styles from './Nav.module.css';

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const bar = useRef(null);

  // scroll progress bar + solid background after the hero starts
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      if (bar.current) bar.current.style.transform = `scaleX(${p})`;
      setScrolled(window.scrollY > 8);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  // highlight the link for the section in view
  useEffect(() => {
    const targets = navLinks.map((l) => document.querySelector(l.href)).filter(Boolean);
    if (!targets.length || typeof IntersectionObserver === 'undefined') return undefined;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, []);

  return (
    <header className={`${styles.nav} ${scrolled ? styles.solid : ''}`}>
      <Container className={styles.inner}>
        <a href="#top" className={styles.brand} aria-label="VÉYRA — back to top" onClick={() => setOpen(false)}>
          <Logo size="38px" />
        </a>

        <button
          type="button"
          className={styles.toggle}
          aria-expanded={open}
          aria-controls="site-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
        </button>

        <nav id="site-menu" className={`${styles.links} ${open ? styles.open : ''}`} aria-label="Case study sections">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={active === l.href ? styles.current : undefined}
              onClick={() => setOpen(false)}
            >
              {l.label}
            </a>
          ))}
        </nav>
      </Container>
      <div className={styles.progress} aria-hidden="true">
        <div ref={bar} className={styles.bar} />
      </div>
    </header>
  );
}
