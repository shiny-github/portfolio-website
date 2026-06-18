import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

const LINKS = [
  {
    icon: Mail,
    label: 'Email',
    display: 'katram.ananya09@gmail.com',
    href: 'mailto:katram.ananya09@gmail.com',
    color: 'cyan',
  },
  {
    icon: LinkedinIcon,
    label: 'LinkedIn',
    display: 'linkedin.com/in/ananya-katram',
    href: 'https://www.linkedin.com/in/ananya-katram',
    color: 'purple',
  },
  {
    icon: GithubIcon,
    label: 'GitHub',
    display: 'github.com/shiny-github',
    href: 'https://github.com/shiny-github',
    color: 'magenta',
  },
];

export default function Contact() {
  const [ref, inView] = useInView(0.2);

  return (
    <section id="contact" className="section-contact">
      <div className="section-wrap" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <h2 className="section-heading">Contact</h2>
          <p className="section-sub">// establish_connection.sh</p>
        </motion.div>

        <motion.p
          className="contact__intro"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.15, duration: 0.5 }}
        >
          Open to data engineering, analytics engineering, and data analyst roles.
          Let&#39;s connect.
        </motion.p>

        <div className="contact__links">
          {LINKS.map(({ icon: Icon, label, display, href, color }, i) => (
            <motion.a
              key={label}
              href={href}
              target={label !== 'Email' ? '_blank' : undefined}
              rel="noopener noreferrer"
              className={`contact__link contact__link--${color}`}
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + i * 0.1, duration: 0.45 }}
              whileHover={{ y: -4, transition: { duration: 0.15 } }}
            >
              <span className="contact__link-icon"><Icon size={24} strokeWidth={1.5} /></span>
              <span className="contact__link-body">
                <span className="contact__link-label mono">{label}</span>
                <span className="contact__link-display">{display}</span>
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
