import { useCallback, useState } from 'react';
import { motion } from 'framer-motion';
import { FiAward, FiEye, FiDownload } from 'react-icons/fi';
import SectionHead from '../components/SectionHead';
import SpotlightCard from '../components/SpotlightCard';
import CertificateModal from '../components/CertificateModal';
import { certificates, profile } from '../data/portfolio';
import './Certificates.css';

const fileName = (c) => `${c.title.replace(/[^\w]+/g, '-')}-${profile.name.replace(/\s+/g, '-')}.pdf`;

export default function Certificates() {
  const [active, setActive] = useState(null);
  const close = useCallback(() => setActive(null), []);

  return (
    <section id="certificates" className="section">
      <div className="container">
        <SectionHead
          eyebrow="06 — Certificates"
          title="Formal training"
          sub="View any certificate in the viewer, or download the original PDF."
        />
        <div className="grid grid-2">
          {certificates.map((c, i) => (
            <SpotlightCard
              key={c.title}
              className="card cert"
              initial={{ opacity: 0, x: i % 2 ? 40 : -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.2, 0.7, 0.2, 1] }}
            >
              <div className="cert-inner">
                <motion.div className="badge" whileHover={{ rotate: 360 }} transition={{ duration: 0.8 }}>
                  <FiAward />
                </motion.div>
                <div className="cert-body">
                  <div className="cert-top">
                    <h3>{c.title}</h3>
                    {c.elite && <span className="elite">Elite</span>}
                  </div>
                  <p className="issuer">{c.issuer}</p>
                  <div className="meta">
                    {c.date && <span>{c.date}</span>}
                    {c.score && <span>Score {c.score}</span>}
                    {c.code && <span>ID {c.code}</span>}
                  </div>
                  <div className="cert-actions">
                    <button type="button" className="cert-btn primary" onClick={() => setActive(c)}>
                      <FiEye /> View
                    </button>
                    <a className="cert-btn" href={c.file} download={fileName(c)}>
                      <FiDownload /> Download
                    </a>
                  </div>
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
      <CertificateModal cert={active} onClose={close} />
    </section>
  );
}
