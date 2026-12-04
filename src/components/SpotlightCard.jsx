import { useRef } from 'react';
import { motion } from 'framer-motion';
import './SpotlightCard.css';

// Outer element keeps the scroll-entrance animation (props).
// Inner element tilts toward the cursor and shows a light spot under it.
export default function SpotlightCard({ as = 'div', className = '', outerClassName = '', children, ...props }) {
  const ref = useRef(null);
  const Comp = motion[as];

  const onMove = (e) => {
    const el = ref.current;
    const r = el.getBoundingClientRect();
    const px = e.clientX - r.left;
    const py = e.clientY - r.top;
    el.style.setProperty('--mx', `${px}px`);
    el.style.setProperty('--my', `${py}px`);
    const rx = (py / r.height - 0.5) * -8;
    const ry = (px / r.width - 0.5) * 8;
    el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg)`;
  };
  const onLeave = () => { ref.current.style.transform = ''; };

  return (
    <Comp className={outerClassName} {...props}>
      <div ref={ref} className={`spotlight ${className}`} onMouseMove={onMove} onMouseLeave={onLeave}>
        {children}
      </div>
    </Comp>
  );
}
