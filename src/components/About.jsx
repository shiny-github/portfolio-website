import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';

const STATS = [
  { label: 'DEGREE',    value: 'MS + BE',     sub: 'Computer Science' },
  { label: 'FOCUS',     value: 'Data + AI',   sub: 'Primary Domain' },
  { label: 'STACK',     value: 'Full-Stack',  sub: 'End-to-End Builder' },
  { label: 'STATUS',    value: 'ACTIVE',      sub: 'Open to Roles' },
];

export default function About() {
  const [ref, inView] = useInView(0.2);

  return (
    <section id="about" className="section-about">
      <div className="section-wrap" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <h2 className="section-heading">About</h2>
          <p className="section-sub">// player_profile.json</p>
        </motion.div>

        <div className="about__grid">
          <motion.div
            className="about__text"
            initial={{ opacity: 0, x: -24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.15, duration: 0.55 }}
          >
            <div className="about__panel">
              <div className="about__panel-header">
                <span className="mono about__panel-label">PROFILE_DATA</span>
                <span className="about__status-dot" />
              </div>
              <p className="about__bio">
                Armed with a broad computer science foundation from a BE and MS,
                I specialize in data — building pipelines that turn raw, messy sources
                into clean, actionable insights, and AI systems that make sense of it all
                in plain English.
              </p>
              <p className="about__bio">
                My primary depth is in Data Engineering and AI/ML: Snowflake, dbt,
                Python, RAG systems, and LLM integration. But I am comfortable across
                the full stack — from FastAPI backends to React frontends — which means
                I ship end-to-end, from raw data ingestion to a deployed, working product.
              </p>
              <p className="about__bio">
                I care about production quality: clean architecture, reproducible pipelines,
                and systems that hold up under real load — not just proof-of-concept demos.
              </p>
            </div>
          </motion.div>

          <motion.div
            className="about__stats"
            initial={{ opacity: 0, x: 24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.25, duration: 0.55 }}
          >
            {STATS.map(({ label, value, sub }, i) => (
              <motion.div
                key={label}
                className="about__stat"
                initial={{ opacity: 0, y: 12 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.08, duration: 0.4 }}
              >
                <span className="about__stat-label mono">{label}</span>
                <span className={`about__stat-value${value === 'Data + AI' ? ' about__stat-value--highlight' : ''}`}>
                  {value}
                </span>
                <span className="about__stat-sub mono">{sub}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
