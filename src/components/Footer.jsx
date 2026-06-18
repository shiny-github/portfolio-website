import { Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <span className="footer__text mono">
          Built by <span className="footer__name">Ananya Katram</span>
        </span>
        <div className="footer__icons">
          <a href="mailto:katram.ananya09@gmail.com" className="footer__icon" aria-label="Email">
            <Mail size={18} />
          </a>
          <a href="https://www.linkedin.com/in/ananya-katram" target="_blank" rel="noopener noreferrer" className="footer__icon" aria-label="LinkedIn">
            <LinkedinIcon size={18} />
          </a>
          <a href="https://github.com/shiny-github" target="_blank" rel="noopener noreferrer" className="footer__icon" aria-label="GitHub">
            <GithubIcon size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
