import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { ExternalLink } from 'lucide-react';
import { GithubIcon } from './Icons';

const PROJECTS = [
  {
    title: 'DataSense',
    desc: 'AI-powered anomaly detection pipeline that processes 1M+ retail transactions through a Snowflake/dbt Bronze-Silver-Gold architecture. Detects anomalies via statistical + ML methods; a RAG-powered AI agent explains findings in plain English.',
    tags: ['Snowflake', 'dbt', 'Python', 'ChromaDB', 'Groq AI', 'FastAPI', 'React'],
    github: 'https://github.com/shiny-github/DataSense',
    live: 'https://data-sense-eight.vercel.app',
  },
  {
    title: 'DataPulse AI',
    desc: 'Self-service analytics platform — upload any dataset and get an automated 5-stage ETL pipeline with auto-detected business domain and RAG-powered Q&A grounded in your own data.',
    tags: ['FastAPI', 'React', 'ChromaDB', 'Groq AI', 'Azure'],
    github: 'https://github.com/shiny-github/datapulse-ai',
    live: 'https://datapulse-ai-six.vercel.app/',
  },
  {
    title: 'Mental Health Risk Detection',
    desc: 'ML pipeline predicting mental health risk from anxiety, depression, and stress indicators. Includes full EDA, label encoding, Random Forest classifier with GridSearchCV hyperparameter tuning, and confusion matrix evaluation.',
    tags: ['Python', 'Pandas', 'Scikit-learn', 'Random Forest', 'EDA'],
    github: 'https://github.com/shiny-github/schizophrenia-detection',
    live: null,
  },
  {
    title: 'Diabetes Prediction App',
    desc: 'Machine learning web app built with Streamlit to predict diabetes risk from patient medical data, serving a trained classification model through an interactive interface.',
    tags: ['Python', 'Streamlit', 'Scikit-learn', 'Machine Learning'],
    github: 'https://github.com/shiny-github/diabetes-prediction-app',
    live: null,
  },
  {
    title: 'Sales Performance Dashboard',
    desc: 'Interactive Power BI dashboard analyzing sales performance across regions and product categories — focused on data cleaning, KPI tracking, and presenting insights in a business-friendly format.',
    tags: ['Power BI', 'Data Analysis', 'KPI Reporting', 'DAX'],
    github: null,
    live: null,
  },
  {
    title: 'Medical Data Analysis',
    desc: 'Exploratory data analysis on medical datasets — handling missing values, visualizing trends and relationships in healthcare data, and building a decision tree classification model.',
    tags: ['Python', 'Pandas', 'EDA', 'Decision Tree', 'Data Visualization'],
    github: null,
    live: null,
  },
  {
    title: 'Online Food Ordering System',
    desc: 'Web-based food ordering application focused on backend logic and database-driven workflows, handling structured order and user data through APIs and relational databases.',
    tags: ['SQL', 'Databases', 'Backend', 'REST APIs'],
    github: null,
    live: null,
  },
];

function ProjectCard({ project, index, inView }) {
  const { title, desc, tags, github, live } = project;
  return (
    <motion.div
      className="project-card"
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: 0.1 + index * 0.07, duration: 0.45 }}
      whileHover={{ y: -6, transition: { duration: 0.2 } }}
    >
      <div className="project-card__header">
        <span className="project-card__index mono">#{String(index + 1).padStart(2, '0')}</span>
        <div className="project-card__links">
          {github && (
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="project-card__link"
              aria-label={`GitHub — ${title}`}
            >
              <GithubIcon size={18} />
            </a>
          )}
          {live && (
            <a
              href={live}
              target="_blank"
              rel="noopener noreferrer"
              className="project-card__link project-card__link--live"
              aria-label={`Live demo — ${title}`}
            >
              <ExternalLink size={18} />
            </a>
          )}
        </div>
      </div>

      <h3 className="project-card__title">{title}</h3>
      <p className="project-card__desc">{desc}</p>

      <div className="project-card__tags">
        {tags.map(t => <span key={t} className="tag">{t}</span>)}
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const [ref, inView] = useInView(0.05);

  return (
    <section id="projects" className="section-projects">
      <div className="section-wrap" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <h2 className="section-heading">Featured Projects</h2>
          <p className="section-sub">// project_registry.json — {PROJECTS.length} entries loaded</p>
        </motion.div>

        <div className="projects__grid">
          {PROJECTS.map((p, i) => (
            <ProjectCard key={p.title} project={p} index={i} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  );
}
