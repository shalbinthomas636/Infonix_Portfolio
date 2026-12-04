import { useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll } from 'framer-motion';
import { FiChevronDown, FiExternalLink } from 'react-icons/fi';
import SectionHead from '../components/SectionHead';
import SpotlightCard from '../components/SpotlightCard';
import { education } from '../data/portfolio';
import './Education.css';

export default function Education() {
  const ref = useRef(null);
  const [open, setOpen] = useState(null);
  // The glowing line draws itself as the visitor scrolls
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] });

  const toggle = (i) => setOpen((o) => (o === i ? null : i));

  return (
    <section id="education" className="section">
      <div className="container">
        <SectionHead
          eyebrow="05 — Education"
          title="Academic background"
          sub="Select any entry to see its details, then visit the institution’s website."
        />
        <div className="timeline" ref={ref}>
          <span className="track" />
          <motion.span className="line" style={{ scaleY: scrollYProgress }} />

          {education.map((e, i) => {
            const isOpen = open === i;
            return (
              <motion.div
                key={e.title}
                className="tl-item"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}
              >
                <span className={`dot ${isOpen ? 'on' : ''}`} />
                <SpotlightCard
                  as="article"
                  className={`card edu ${isOpen ? 'open' : ''}`}
                  role="button"
                  tabIndex={0}
                  aria-expanded={isOpen}
                  onClick={() => toggle(i)}
                  onKeyDown={(ev) => {
                    if (ev.key === 'Enter' || ev.key === ' ') {
                      ev.preventDefault();
                      toggle(i);
                    }
                  }}
                >
                  <span className="years">{e.years}</span>
                  <h3>{e.title}</h3>
                  <p className="inst">{e.place}</p>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="more"
                        className="more"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.45, ease: [0.2, 0.7, 0.2, 1] }}
                      >
                        <dl>
                          {e.details.map(([k, v]) => (
                            <div key={k}>
                              <dt>{k}</dt>
                              <dd>{v}</dd>
                            </div>
                          ))}
                        </dl>
                        <a
                          href={e.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-neon visit"
                          onClick={(ev) => ev.stopPropagation()}
                          onKeyDown={(ev) => ev.stopPropagation()}
                        >
                          Visit institution website <FiExternalLink />
                        </a>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <span className="more-btn">
                    {isOpen ? 'Show less' : 'Show more'}
                    <motion.span animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.35 }} className="chev">
                      <FiChevronDown />
                    </motion.span>
                  </span>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
