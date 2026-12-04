import { motion } from 'framer-motion';
import { FiExternalLink } from 'react-icons/fi';
import SectionHead from '../components/SectionHead';
import SpotlightCard from '../components/SpotlightCard';
import { projects } from '../data/portfolio';
import './Projects.css';

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionHead
          eyebrow="03 — Completed Projects"
          title="Selected work"
          sub="Each project opens its GitHub repository or live site in a new tab."
        />
        <div className="grid grid-3">
          {projects.map((p, i) => (
            <SpotlightCard
              key={p.title}
              as="a"
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${p.title}, opens in a new tab`}
              className="card project"
              outerClassName="project-link"
              initial={{ opacity: 0, y: 50, rotateX: -10 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: (i % 3) * 0.12, duration: 0.8, ease: [0.2, 0.7, 0.2, 1] }}
            >
              <div className="thumb">
                <motion.img
                  src={p.img}
                  alt={p.alt}
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}
                  onError={(e) => (e.currentTarget.style.display = 'none')}
                />
                <div className="ph" aria-hidden="true">{String(i + 1).padStart(2, '0')}</div>
                <div className="overlay">View project <FiExternalLink /></div>
              </div>
              <div className="body">
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
