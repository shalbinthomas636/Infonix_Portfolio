import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { FiArrowRight, FiTarget } from 'react-icons/fi';
import useTypewriter from '../hooks/useTypewriter';
import useScramble from '../hooks/useScramble';
import { profile, certificates, projects, experience } from '../data/portfolio';
import './Home.css';

const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } } };
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.2, 0.7, 0.2, 1] } },
};

export default function Home() {
  const word = useTypewriter(profile.roles);
  const heroName = useScramble(profile.name, { delay: 900 });
  const stats = [
    { value: certificates.length, label: 'Certifications' },
    { value: projects.length, label: 'Projects built' },
    { value: '8.27', label: 'MCA CGPA (out of 10)' },
    { value: 'Intern', label: `Current · ${experience[0].company}` },
  ];

  // 3D tilt that follows the mouse over the hero card
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 150, damping: 18 });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), { stiffness: 150, damping: 18 });

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => { mx.set(0); my.set(0); };

  return (
    <section id="home" className="section home">
      <div className="container home-grid">
        <motion.div variants={stagger} initial="hidden" animate="show">
          <motion.span className="status" variants={fadeUp}>
            <span className="pulse" /> Available for new opportunities
          </motion.span>
          <motion.span className="status current" variants={fadeUp}>
            <span className="pulse" /> Currently Technical Intern at Infonix Solutions
          </motion.span>
          <motion.h1 className="hero-name" variants={fadeUp}>
            Hi, I'm <span className="accent">{heroName}</span>
          </motion.h1>
          <motion.div className="typed" variants={fadeUp}>
            {word}<span className="caret" />
          </motion.div>
          <motion.p className="intro" variants={fadeUp}>{profile.intro}</motion.p>
          <motion.p className="seeking" variants={fadeUp}><FiTarget /> {profile.seeking}</motion.p>
          <motion.div className="hero-cta" variants={fadeUp}>
            <motion.a href="#projects" className="btn btn-neon" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
              View Projects <FiArrowRight />
            </motion.a>
            <motion.a href="#contact" className="btn btn-ghost" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
              Contact Me
            </motion.a>
          </motion.div>
        </motion.div>

        <motion.div
          className="tilt-wrap"
          onMouseMove={onMove}
          onMouseLeave={onLeave}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <motion.div
            className="hero-card"
            style={{ rotateX, rotateY }}
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          >
            <div className="dots"><span /><span /><span /></div>
            <pre>
              <span className="com">// about-me.js</span>{'\n'}
              <span className="kw">const</span> me = {'{'}{'\n'}
              {'  '}name: <span className="str">"{profile.name}"</span>,{'\n'}
              {'  '}role: <span className="str">"{profile.roles[0]}"</span>,{'\n'}
              {'  '}coffee: <span className="str">"∞"</span>,{'\n'}
              {'  '}openTo: [<span className="str">"projects"</span>, <span className="str">"collabs"</span>],{'\n'}
              {'}'};{'\n'}
              <span className="kw">export default</span> me;
            </pre>
          </motion.div>
        </motion.div>
      </div>
      <div className="container stats">
        {stats.map((st, i) => (
          <motion.div
            key={st.label}
            className="card stat"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 + i * 0.1, duration: 0.6, ease: [0.2, 0.7, 0.2, 1] }}
          >
            <strong>{st.value}</strong>
            <span>{st.label}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
