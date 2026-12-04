import { motion, useMotionValue, useSpring } from 'framer-motion';
import { FiMail, FiDownload, FiLinkedin, FiGithub } from 'react-icons/fi';
import { profile } from '../data/portfolio';
import './Contact.css';

export default function Contact() {
  // Magnetic email button: it leans toward the cursor
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 200, damping: 15 });
  const y = useSpring(my, { stiffness: 200, damping: 15 });

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left - r.width / 2) * 0.3);
    my.set((e.clientY - r.top - r.height / 2) * 0.3);
  };
  const onLeave = () => { mx.set(0); my.set(0); };

  return (
    <section id="contact" className="section">
      <div className="container">
        <motion.div
          className="contact-box"
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, ease: [0.2, 0.7, 0.2, 1] }}
        >
          <span className="eyebrow">09 — Contact</span>
          <h2>Let's build something <span>together.</span></h2>
          <p>Looking for an entry-level developer? My inbox is open.</p>
          <div className="actions">
            <motion.a
              href={`mailto:${profile.email}`}
              className="btn btn-neon big"
              style={{ x, y }}
              onMouseMove={onMove}
              onMouseLeave={onLeave}
            >
              <FiMail /> Email Me
            </motion.a>
            <motion.a href={profile.cvUrl} download className="btn btn-ghost big" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
              <FiDownload /> Download CV
            </motion.a>
          </div>
          <div className="social">
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><FiLinkedin /> LinkedIn</a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><FiGithub /> GitHub</a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
