import { useEffect, useRef } from 'react';
import './ParticleField.css';

// Drifting code glyphs (0 1 { } < / >) that scatter away from the cursor
export default function ParticleField() {
  const ref = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    const glyphs = ['0', '1', '{', '}', '<', '/', '>', ';', '+'];
    const mouse = { x: -9999, y: -9999 };
    let w = 0, h = 0, parts = [], raf, frame = 0, rgb = '205,242,59';
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const readColor = () =>
      getComputedStyle(document.documentElement).getPropertyValue('--glow-rgb').trim() || rgb;

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(70, Math.floor((w * h) / 22000));
      parts = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.25,
        vy: -(Math.random() * 0.35 + 0.08),
        c: glyphs[Math.floor(Math.random() * glyphs.length)],
        s: Math.random() * 8 + 10,
        a: Math.random() * 0.5 + 0.2,
      }));
    };

    const draw = () => {
      frame++;
      if (frame % 60 === 0) rgb = readColor();
      ctx.clearRect(0, 0, w, h);
      for (const p of parts) {
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const d = Math.hypot(dx, dy);
        if (d < 140 && d > 0) { p.x += (dx / d) * 1.4; p.y += (dy / d) * 1.4; }
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -20) { p.y = h + 20; p.x = Math.random() * w; }
        if (p.x < -20) p.x = w + 20;
        if (p.x > w + 20) p.x = -20;
        ctx.font = `${p.s}px ui-monospace, monospace`;
        ctx.fillStyle = `rgba(${rgb},${p.a})`;
        ctx.fillText(p.c, p.x, p.y);
      }
      raf = requestAnimationFrame(draw);
    };

    const onMove = (e) => { mouse.x = e.clientX; mouse.y = e.clientY; };
    resize();
    draw();
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMove);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
    };
  }, []);

  return <canvas ref={ref} className="particles" aria-hidden="true" />;
}
