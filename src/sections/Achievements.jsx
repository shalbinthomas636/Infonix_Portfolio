import { motion } from 'framer-motion';
import SectionHead from '../components/SectionHead';
import { achievements } from '../data/portfolio';
import './Achievements.css';

export default function Achievements() {
  return (
    <section id="achievements" className="section">
      <div className="container">
        <SectionHead
          eyebrow="07 — Achievements"
          title="Community & leadership"
          sub="Service and teamwork outside the classroom."
        />
        <div className="grid grid-2">
          {achievements.map((a, i) => {
            const Icon = a.icon;
            return (
              <motion.div
                key={a.title}
                className="card ach"
                initial={{ opacity: 0, y: 40, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: i * 0.12, duration: 0.7 }}
              >
                <Icon className="trophy" aria-hidden="true" />
                {a.year && <span className="yr">{a.year}</span>}
                <h3>{a.title}</h3>
                <p>{a.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
