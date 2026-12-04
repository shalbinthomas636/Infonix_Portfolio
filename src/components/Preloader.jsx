import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { profile } from '../data/portfolio';
import './Preloader.css';

const BOOT = [
  '> boot portfolio.exe',
  '> loading modules ............ [ ok ]',
  '> mounting projects ........... [ ok ]',
  '> verifying certificates ...... [ ok ]',
  `> welcome, ${profile.name.split(' ')[0]}_`,
];

// Computer boot sequence intro, then a shutter closes upward
export default function Preloader() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setShow(false), 2900);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="preloader"
          exit={{ clipPath: 'inset(0 0 100% 0)', transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
          aria-hidden="true"
        >
          <div className="boot">
            {BOOT.map((line, i) => (
              <motion.p
                key={line}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + i * 0.42, duration: 0.3 }}
              >
                {line}
              </motion.p>
            ))}
            <span className="cursor-blink" />
          </div>
          <div className="pl-bar">
            <motion.i initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 2.4, ease: 'easeInOut' }} />
          </div>
          <motion.p
            className="pl-name"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            {profile.name.toUpperCase()}
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
