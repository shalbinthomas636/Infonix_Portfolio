import { motion } from 'framer-motion';
import SectionHead from '../components/SectionHead';
import { interests } from '../data/portfolio';
import './Interests.css';

export default function Interests() {
  return (
    <section id="interests" className="section">
      <div className="container interests">
        <SectionHead
          eyebrow="08 — Interest Areas"
          title="Beyond the screen"
          sub="Topics I enjoy and am happy to talk about."
        />
        <motion.div
          className="tags"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.5 }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
        >
          {interests.map((t) => (
            <motion.span
              key={t}
              className="tag"
              variants={{
                hidden: { opacity: 0, scale: 0.6 },
                show: { opacity: 1, scale: 1, transition: { type: 'spring', stiffness: 260, damping: 18 } },
              }}
              whileHover={{ y: -4, rotate: -2 }}
            >
              {t}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
