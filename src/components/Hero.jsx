import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const BOOT_LINES = [
  '> INITIALIZING SYSTEM...',
  '> LOADING PROFILE: ananya_katram.json',
  '> STATUS: MS Computer Science @ UT Arlington',
  '> CORE_MODULES: [data_pipelines, ai_systems, analytics]',
  '> DEPLOYING PORTFOLIO... OK',
  '> CONNECTION ESTABLISHED ✓',
];

function TerminalBoot() {
  const [lines, setLines] = useState([]);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      if (i < BOOT_LINES.length) {
        setLines(prev => [...prev, BOOT_LINES[i]]);
        i++;
      } else {
        clearInterval(timer);
        setTimeout(() => setDone(true), 400);
      }
    }, 320);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="terminal">
      <div className="terminal__bar">
        <span className="terminal__dot terminal__dot--red" />
        <span className="terminal__dot terminal__dot--yellow" />
        <span className="terminal__dot terminal__dot--green" />
        <span className="terminal__title">system_status.sh</span>
      </div>
      <div className="terminal__body">
        {lines.map((line, idx) => (
          <motion.div
            key={idx}
            className={`terminal__line${idx === lines.length - 1 && !done ? ' terminal__line--typing' : ''}`}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.18 }}
          >
            {line}
          </motion.div>
        ))}
        {!done && <span className="terminal__cursor">█</span>}
        {done && (
          <motion.div
            className="terminal__line terminal__line--success"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {`> READY. WELCOME TO ANANYA'S PORTFOLIO.`}
          </motion.div>
        )}
      </div>
    </div>
  );
}

export default function Hero() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="hero" className="hero">
      <div className="hero__content">
        <motion.div
          className="hero__tag"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
        >
          <span className="hero__tag-dot" />
          SYSTEM ONLINE
        </motion.div>

        <motion.h1
          className="hero__name"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.6 }}
        >
          Ananya Katram
        </motion.h1>

        <motion.p
          className="hero__tagline"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          Data Analyst · Analytics Engineer · Data Engineer
        </motion.p>

        <motion.p
          className="hero__sub"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.5 }}
        >
          MS Computer Science @ UT Arlington — building production-grade data pipelines and AI-powered systems
        </motion.p>

        <motion.div
          className="hero__cta"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.5 }}
        >
          <button className="btn btn-primary" onClick={() => scrollTo('projects')}>
            <span>{'>'}</span> View Projects
          </button>
          <button className="btn btn-secondary" onClick={() => scrollTo('resume')}>
            <span>{'>'}</span> Download Resume
          </button>
        </motion.div>
      </div>

      <motion.div
        className="hero__terminal"
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.3, duration: 0.7, ease: 'easeOut' }}
      >
        <TerminalBoot />
      </motion.div>

      {/* Decorative corner accents */}
      <div className="hero__corner hero__corner--tl" />
      <div className="hero__corner hero__corner--br" />
    </section>
  );
}
