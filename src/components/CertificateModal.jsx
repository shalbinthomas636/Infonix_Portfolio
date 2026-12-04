import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiX, FiExternalLink } from 'react-icons/fi';
import './CertificateModal.css';

// Opens a certificate PDF in an in-page viewer. Closes on Escape or outside click.
export default function CertificateModal({ cert, onClose }) {
  useEffect(() => {
    if (!cert) return;
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [cert, onClose]);

  return (
    <AnimatePresence>
      {cert && (
        <motion.div
          className="modal-backdrop"
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <motion.div
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-label={cert.title}
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, y: 50, scale: 0.94, rotateX: 8 }}
            animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
            exit={{ opacity: 0, y: 30, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 240, damping: 24 }}
          >
            <header className="modal-head">
              <div>
                <strong>{cert.title}</strong>
                <span>{cert.issuer}</span>
              </div>
              <div className="modal-actions">
                <a href={cert.file} target="_blank" rel="noopener noreferrer">
                  Open <FiExternalLink />
                </a>
                <button onClick={onClose} aria-label="Close certificate"><FiX /></button>
              </div>
            </header>
            <iframe src={cert.file} title={cert.title} />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
