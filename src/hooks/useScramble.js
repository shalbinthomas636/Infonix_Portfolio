import { useEffect, useState } from 'react';

const GLYPHS = '!<>-_\\/[]{}=+*^?#01';

// "Decodes" text: random glyphs settle into the final word, left to right
export default function useScramble(final, { duration = 1400, delay = 300 } = {}) {
  const [text, setText] = useState(final);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { setText(final); return; }

    let raf;
    const start = performance.now() + delay;
    const tick = (now) => {
      const p = Math.min(1, Math.max(0, (now - start) / duration));
      const settled = Math.floor(p * final.length);
      let out = '';
      for (let i = 0; i < final.length; i++) {
        out += final[i] === ' ' || i < settled
          ? final[i]
          : GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
      }
      setText(p < 1 ? out : final);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [final, duration, delay]);

  return text;
}
