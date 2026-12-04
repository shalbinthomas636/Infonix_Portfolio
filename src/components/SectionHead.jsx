import { motion } from 'framer-motion';
import './SectionHead.css';

const ease = [0.2, 0.7, 0.2, 1];

// Shared heading: the eyebrow fades in, a rule grows, then each word rises out of a mask
export default function SectionHead({ eyebrow, title, sub }) {
  const words = title.split(' ');
  return (
    <div className="section-head">
      <motion.span
        className="eyebrow"
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.6, ease }}
      >
        {eyebrow}
      </motion.span>
      <motion.span
        className="rule"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.9, ease, delay: 0.15 }}
      />
      <h2 className="section-title" aria-label={title}>
        {words.map((w, i) => (
          <span className="word-mask" key={i} aria-hidden="true">
            <motion.span
              className="word"
              initial={{ y: '110%', filter: 'blur(8px)' }}
              whileInView={{ y: '0%', filter: 'blur(0px)' }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.8, ease, delay: 0.1 + i * 0.08 }}
            >
              {w}
            </motion.span>{' '}
          </span>
        ))}
      </h2>
      {sub && (
        <motion.p
          className="section-sub"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.7, ease, delay: 0.3 }}
        >
          {sub}
        </motion.p>
      )}
    </div>
  );
}
