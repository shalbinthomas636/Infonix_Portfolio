import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { navLinks, profile } from '../data/portfolio';
import ThemeControls from './ThemeControls';
import './Header.css';

export default function Header({ onLogoTripleClick }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');
  const clicks = useRef(0);
  const timer = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    navLinks.forEach(([id]) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  // Hidden detail: triple-click the logo to toggle the matrix palette
  const handleLogo = (e) => {
    clicks.current += 1;
    clearTimeout(timer.current);
    timer.current = setTimeout(() => (clicks.current = 0), 600);
    if (clicks.current === 3) {
      e.preventDefault();
      clicks.current = 0;
      onLogoTripleClick();
    }
  };

  return (
    <motion.header
      className={`header ${scrolled ? 'scrolled' : ''}`}
      initial={{ y: -90, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9, ease: [0.2, 0.7, 0.2, 1] }}
    >
      <nav className="header-inner container" aria-label="Main">
        <a href="#home" className="brand" onClick={handleLogo}>
          <span className="mark">&lt;/&gt;</span>
          <span>{profile.name}</span>
        </a>

        <div className="header-tools">
          <a href={profile.cvUrl} download className="header-cv">Résumé</a>
          <ThemeControls />
          <button
            className="menu-btn"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-label="Toggle navigation"
          >
            <span /><span />
          </button>
        </div>

        <ul className={`nav-list ${open ? 'open' : ''}`}>
          {navLinks.map(([id, label]) => (
            <li key={id}>
              <a href={`#${id}`} className={active === id ? 'active' : ''} onClick={() => setOpen(false)}>
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </motion.header>
  );
}
