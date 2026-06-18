import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const LINKS = [
  { id: 'hero',       label: 'HOME' },
  { id: 'about',      label: 'ABOUT' },
  { id: 'knowledge',  label: 'SKILLS' },
  { id: 'projects',   label: 'PROJECTS' },
  { id: 'resume',     label: 'RESUME' },
  { id: 'contact',    label: 'CONTACT' },
];

export default function Nav() {
  const [active, setActive] = useState('hero');
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      for (let i = LINKS.length - 1; i >= 0; i--) {
        const el = document.getElementById(LINKS[i].id);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActive(LINKS[i].id);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <motion.nav
      className={`nav${scrolled ? ' nav--scrolled' : ''}`}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <button className="nav__logo" onClick={() => scrollTo('hero')}>
        <span className="nav__logo-bracket">[</span>
        AK
        <span className="nav__logo-bracket">]</span>
      </button>

      {/* Desktop links */}
      <ul className="nav__links">
        {LINKS.map(({ id, label }) => (
          <li key={id}>
            <button
              className={`nav__link${active === id ? ' nav__link--active' : ''}`}
              onClick={() => scrollTo(id)}
            >
              {label}
              {active === id && (
                <motion.span
                  className="nav__link-bar"
                  layoutId="nav-bar"
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              )}
            </button>
          </li>
        ))}
      </ul>

      {/* Mobile hamburger */}
      <button
        className={`nav__burger${menuOpen ? ' nav__burger--open' : ''}`}
        onClick={() => setMenuOpen(v => !v)}
        aria-label="Toggle menu"
      >
        <span /><span /><span />
      </button>

      {menuOpen && (
        <motion.ul
          className="nav__mobile"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
        >
          {LINKS.map(({ id, label }) => (
            <li key={id}>
              <button
                className={`nav__link${active === id ? ' nav__link--active' : ''}`}
                onClick={() => scrollTo(id)}
              >
                {label}
              </button>
            </li>
          ))}
        </motion.ul>
      )}
    </motion.nav>
  );
}
