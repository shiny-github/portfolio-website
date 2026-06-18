import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import {
  Brain, Database, Code2, Cloud, Server, Cpu
} from 'lucide-react';

const AREAS = [
  {
    icon: Brain,
    title: 'AI / ML',
    desc: 'Machine learning, anomaly detection, RAG systems, LLM integration, model evaluation.',
    primary: true,
  },
  {
    icon: Database,
    title: 'Data Engineering',
    desc: 'Production pipelines, Snowflake, dbt, ETL/ELT, data warehousing, Bronze-Silver-Gold architecture.',
    primary: true,
  },
  {
    icon: Code2,
    title: 'Web Development',
    desc: 'Full-stack apps from FastAPI + Python backends to React frontends, REST APIs, Streamlit.',
    primary: false,
  },
  {
    icon: Cloud,
    title: 'Cloud & DevOps',
    desc: 'AWS, Azure, CI/CD pipelines, deployment workflows, containerization concepts.',
    primary: false,
  },
  {
    icon: Server,
    title: 'Databases',
    desc: 'SQL, data modeling, relational warehousing, query optimization, NoSQL fundamentals.',
    primary: false,
  },
  {
    icon: Cpu,
    title: 'Software Engineering',
    desc: 'OOP, system design principles, algorithms, data structures, clean code practices.',
    primary: false,
  },
];

export default function Knowledge() {
  const [ref, inView] = useInView(0.1);

  return (
    <section id="knowledge" className="section-knowledge">
      <div className="section-wrap" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <h2 className="section-heading">Areas of Knowledge</h2>
          <p className="section-sub">// skill_tree.json — primary modules highlighted</p>
        </motion.div>

        <div className="knowledge__grid">
          {AREAS.map(({ icon: Icon, title, desc, primary }, i) => (
            <motion.div
              key={title}
              className={`knowledge__card${primary ? ' knowledge__card--primary' : ''}`}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 + i * 0.08, duration: 0.45 }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
            >
              {primary && <div className="knowledge__badge mono">PRIMARY</div>}
              <div className={`knowledge__icon${primary ? ' knowledge__icon--primary' : ''}`}>
                <Icon size={28} strokeWidth={1.5} />
              </div>
              <h3 className="knowledge__title">{title}</h3>
              <p className="knowledge__desc">{desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
