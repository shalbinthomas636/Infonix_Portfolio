import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring, useMotionValue, useTransform } from 'framer-motion';
import { FiArrowUp } from 'react-icons/fi';
import './Effects.css';

// Thin progress bar at the top of the page
export function ScrollProgress() {
  const [pct, setPct] = useState(0);

  useEffect(() => {
    let raf = 0;
    // Re-measure on every scroll and every layout change, so the bar stays accurate
    // as sections reveal and images load (the cached value was the old bug).
    const update = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        setPct(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
      });
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    const ro = new ResizeObserver(update);
    ro.observe(document.body);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      ro.disconnect();
    };
  }, []);

  return (
    <div
      className="progress"
      role="progressbar"
      aria-label="Page scroll progress"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(pct * 100)}
    >
      <div className="progress-fill" style={{ transform: `scaleX(${pct})` }} />
    </div>
  );
}

// Soft light that follows the cursor (desktop only)
export function CursorGlow() {
  const x = useMotionValue(-500);
  const y = useMotionValue(-500);
  const sx = useSpring(x, { stiffness: 150, damping: 20 });
  const sy = useSpring(y, { stiffness: 150, damping: 20 });

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const move = (e) => { x.set(e.clientX); y.set(e.clientY); };
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, [x, y]);

  return <motion.div className="glow" style={{ x: sx, y: sy }} aria-hidden="true" />;
}

// Blurred color orbs that drift slowly as you scroll (parallax)
export function Orbs() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 4000], [0, -900]);
  const y2 = useTransform(scrollY, [0, 4000], [0, -400]);
  return (
    <div className="orbs" aria-hidden="true">
      <motion.span className="orb o1" style={{ y: y1 }} />
      <motion.span className="orb o2" style={{ y: y2 }} />
    </div>
  );
}

export function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <motion.button
      className={`to-top ${show ? 'show' : ''}`}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.92 }}
    >
      <FiArrowUp />
    </motion.button>
  );
}
