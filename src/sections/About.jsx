import { motion } from 'framer-motion';
import { FiDownload, FiImage } from 'react-icons/fi';
import SectionHead from '../components/SectionHead';
import { about, profile } from '../data/portfolio';
import './About.css';

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <SectionHead eyebrow="01 — About" title="A little about me" />
        <div className="about-grid">
          <div>
            {about.paragraphs.map((p, i) => (
              <motion.p
                key={i}
                className={i === 0 ? 'lead' : 'muted'}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.7 }}
              >
                {p}
              </motion.p>
            ))}
            <div className="about-actions">
              <motion.a
                href={profile.cvUrl}
                download
                className="btn btn-neon"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
              >
                <FiDownload /> Download CV
              </motion.a>
              <motion.a
                href="/images/shalbin.png"
                download="Shalbin-Thomas-photo.png"
                className="btn btn-ghost"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
              >
                <FiImage /> Download photo
              </motion.a>
            </div>
          </div>

          <div className="about-side">
            <motion.div
              className="avatar"
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9 }}
            >
              <img src="/images/shalbin.png" alt={`Portrait of ${profile.name}`} />
              <span className="scan" aria-hidden="true" />
            </motion.div>

            <motion.div
              className="card facts"
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              {about.facts.map(([label, value]) => (
                <div className="fact" key={label}>
                  <span>{label}</span>
                  <strong>{value}</strong>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
