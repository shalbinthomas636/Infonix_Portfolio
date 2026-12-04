import { motion } from 'framer-motion';
import { FiBriefcase, FiMapPin, FiCalendar } from 'react-icons/fi';
import SectionHead from '../components/SectionHead';
import SpotlightCard from '../components/SpotlightCard';
import { experience } from '../data/portfolio';
import './Experience.css';

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <SectionHead
          eyebrow="05 — Experience"
          title="Professional experience"
          sub="Hands-on work alongside my studies."
        />
        <div className="exp-list">
          {experience.map((e, i) => (
            <motion.div
              key={e.company + e.role}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: i * 0.1, ease: [0.2, 0.7, 0.2, 1] }}
            >
              <SpotlightCard className="card exp-card">
                <div className="exp-top">
                  <span className="exp-icon"><FiBriefcase /></span>
                  <div>
                    <h3>{e.role}</h3>
                    <p className="exp-company">{e.company}</p>
                  </div>
                  {e.current && (
                    <span className="live"><span className="live-dot" /> Current</span>
                  )}
                </div>
                <div className="exp-meta">
                  <span><FiMapPin /> {e.location}</span>
                  <span><FiCalendar /> {e.period}</span>
                </div>
                <p className="exp-desc">{e.summary}</p>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
