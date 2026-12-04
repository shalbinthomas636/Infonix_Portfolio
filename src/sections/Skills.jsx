import { motion } from 'framer-motion';
import {
  FiCode, FiLayers, FiCpu, FiGlobe, FiDatabase, FiBox, FiTool, FiUsers,
} from 'react-icons/fi';
import {
  SiPython, SiPhp, SiJavascript, SiDjango, SiFlask, SiLaravel, SiBootstrap,
  SiScikitlearn, SiPandas, SiNumpy, SiHtml5, SiCss, SiMysql, SiGit, SiGithub,
  SiLinux, SiNetlify, SiCplusplus,
} from 'react-icons/si';
import SectionHead from '../components/SectionHead';
import SpotlightCard from '../components/SpotlightCard';
import { skillGroups } from '../data/portfolio';
import './Skills.css';

const groupIcons = {
  code: FiCode, layers: FiLayers, cpu: FiCpu, globe: FiGlobe,
  database: FiDatabase, box: FiBox, tool: FiTool, users: FiUsers,
};

// Brand icons for technologies that have one; other items show text only
const techIcons = {
  'Python': SiPython, 'PHP': SiPhp, 'JavaScript': SiJavascript, 'C++': SiCplusplus,
  'Django': SiDjango, 'Flask': SiFlask, 'Laravel': SiLaravel, 'Bootstrap': SiBootstrap,
  'scikit-learn': SiScikitlearn, 'Pandas': SiPandas, 'NumPy': SiNumpy,
  'HTML5': SiHtml5, 'CSS3': SiCss, 'MySQL': SiMysql,
  'Git': SiGit, 'GitHub': SiGithub, 'Linux': SiLinux, 'Netlify': SiNetlify,
};

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <SectionHead
          eyebrow="02 — Skills"
          title="Technical skills"
          sub="Organised the way they appear on my resume."
        />
        <div className="skills-grid">
          {skillGroups.map((g, i) => {
            const GroupIcon = groupIcons[g.icon];
            return (
              <motion.div
                key={g.title}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.6, delay: (i % 4) * 0.08, ease: [0.2, 0.7, 0.2, 1] }}
              >
                <SpotlightCard className="card skill-card">
                  <div className="sk-head">
                    <span className="sk-icon"><GroupIcon /></span>
                    <h3>{g.title}</h3>
                  </div>
                  <div className="chips">
                    {g.items.map((item) => {
                      const Icon = techIcons[item];
                      return (
                        <span className="chip" key={item}>
                          {Icon && <Icon aria-hidden="true" />}
                          {item}
                        </span>
                      );
                    })}
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
