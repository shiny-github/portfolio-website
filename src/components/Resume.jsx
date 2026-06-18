import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { Download } from 'lucide-react';

export default function Resume() {
  const [ref, inView] = useInView(0.1);

  return (
    <section id="resume" className="section-resume">
      <div className="section-wrap" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <h2 className="section-heading">Resume</h2>
          <p className="section-sub">// credentials.pdf — last updated recently</p>
        </motion.div>

        <motion.div
          className="resume__actions"
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.15, duration: 0.45 }}
        >
          <a
            href="/resume.pdf"
            download="Ananya_Katram_Resume.pdf"
            className="btn btn-primary resume__download"
          >
            <Download size={16} />
            Download Resume
          </a>
        </motion.div>

        <motion.div
          className="resume__viewer"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.25, duration: 0.5 }}
        >
          <div className="resume__frame-wrap">
            <div className="resume__frame-bar">
              <span className="resume__frame-dot" />
              <span className="resume__frame-dot" />
              <span className="resume__frame-dot" />
              <span className="mono resume__frame-label">Ananya_Katram_Resume.pdf</span>
            </div>
            <iframe
              src="/resume.pdf"
              title="Ananya Katram Resume"
              className="resume__iframe"
              loading="lazy"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
