import { motion } from 'framer-motion';
import SectionHead from '../components/SectionHead';
import SpotlightCard from '../components/SpotlightCard';
import { services } from '../data/portfolio';
import './Services.css';

const container = { hidden: {}, show: { transition: { staggerChildren: 0.12 } } };
const card = {
  hidden: { opacity: 0, y: 30, rotateX: -12 },
  show: { opacity: 1, y: 0, rotateX: 0, transition: { duration: 0.7, ease: [0.2, 0.7, 0.2, 1] } },
};

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="container">
        <SectionHead
          eyebrow="04 — How I Can Help You"
          title="Marketing & promotion"
          sub="Ways I can help you or your project get noticed."
        />
        <motion.div
          className="grid grid-4"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          {services.map((s) => {
            const Icon = s.icon;
            return (
              <SpotlightCard key={s.title} className="card service" variants={card}>
                <div className="icon"><Icon /></div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </SpotlightCard>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
