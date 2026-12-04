import { useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { FiSun, FiMoon, FiDroplet, FiCheck } from 'react-icons/fi';
import { PALETTES, useTheme } from '../context/ThemeContext';
import './ThemeControls.css';

export default function ThemeControls() {
  const { mode, setMode, palette, setPalette } = useTheme();
  const [veil, setVeil] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const btnRef = useRef(null);

  // Dark mode "night" wipe rises from the button. Light mode "scanner" sweeps downward.
  const switchMode = () => {
    if (veil) return;
    const next = mode === 'dark' ? 'light' : 'dark';
    const r = btnRef.current.getBoundingClientRect();
    const x = r.left + r.width / 2;
    const y = r.top + r.height / 2;
    setVeil({ to: next, phase: 'in', x, y });
    setTimeout(() => setMode(next), 520);
    setTimeout(() => setVeil((v) => (v ? { ...v, phase: 'out' } : v)), 580);
    setTimeout(() => setVeil(null), 1150);
  };

  const veilEl = veil && createPortal(
    <div
      className={`veil ${veil.to === 'dark' ? 'veil-night' : 'veil-scan'} ${veil.phase === 'out' ? 'is-out' : ''}`}
      style={{ '--x': `${veil.x}px`, '--y': `${veil.y}px` }}
      aria-hidden="true"
    >
      <div className="veil-layer" />
      <div className="veil-line" />
    </div>,
    document.body
  );

  return (
    <div className="tools">
      <button
        ref={btnRef}
        className="icon-btn"
        onClick={switchMode}
        aria-label={mode === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
        title={mode === 'dark' ? 'Light theme' : 'Dark theme'}
      >
        {mode === 'dark' ? <FiSun /> : <FiMoon />}
      </button>

      <div className="pal-wrap">
        <button
          className="icon-btn"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label="Choose colour combination"
          aria-expanded={menuOpen}
          title="Colour combinations"
        >
          <FiDroplet />
        </button>
        <AnimatePresence>
          {menuOpen && (
            <>
              <div className="pal-scrim" onClick={() => setMenuOpen(false)} />
              <motion.div
                className="pal-menu"
                initial={{ opacity: 0, y: -10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.96 }}
                transition={{ duration: 0.25 }}
              >
                <p className="pal-title">Colour combinations</p>
                {PALETTES.map((p, i) => (
                  <motion.button
                    key={p.id}
                    className={`pal-item ${palette === p.id ? 'active' : ''}`}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    whileHover={{ x: 4 }}
                    onClick={() => { setPalette(p.id); setMenuOpen(false); }}
                  >
                    <span
                      className="sw"
                      style={{ background: `linear-gradient(135deg, ${p.swatch[0]} 50%, ${p.swatch[1]} 50%)` }}
                    />
                    <span>{p.name}</span>
                    {palette === p.id && <FiCheck />}
                  </motion.button>
                ))}
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
      {veilEl}
    </div>
  );
}
