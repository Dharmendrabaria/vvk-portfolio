import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RiMenu3Line, RiCloseLine, RiMoonLine, RiSunLine } from 'react-icons/ri';
import { useTheme } from '../../context/ThemeContext';
import './Navbar.css';

const NAV_LINKS = [
  { label: 'Home',      href: '#hero'      },
  { label: 'About',     href: '#about'     },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Services',  href: '#services'  },
  { label: 'Contact',   href: '#contact'   },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive]     = useState('');
  const { theme, toggleTheme }  = useTheme();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
      // Highlight active section
      const sections = document.querySelectorAll('section[id]');
      sections.forEach(sec => {
        if (window.scrollY >= sec.offsetTop - 140) setActive(sec.id);
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const close = () => setMenuOpen(false);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    close();
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
        {/* Logo */}
        <a href="#hero" className="nav-logo" onClick={e => handleNavClick(e, '#hero')} aria-label="Vivek Baraiya">
          <img src="/logo.png" alt="VB Logo" style={{ height: '40px', width: 'auto', filter: 'drop-shadow(0 0 5px rgba(0, 229, 255, 0.4))' }} />
          <span className="nav-logo-text">
            VIVEK <span className="nav-logo-accent">BARAIYA</span>
          </span>
        </a>

        {/* Desktop links */}
        <ul className="nav-links">
          {NAV_LINKS.map(link => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`nav-link ${active === link.href.slice(1) ? 'nav-link--active' : ''}`}
                onClick={e => handleNavClick(e, link.href)}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA + Hamburger */}
        <div className="nav-actions">
          <a href="#contact" className="btn-hire" onClick={e => handleNavClick(e, '#contact')} data-cursor-click="true">
            Hire Me
          </a>
          
          <button
            className="hamburger"
            onClick={() => setMenuOpen(o => !o)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <RiCloseLine size={26} /> : <RiMenu3Line size={26} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-menu"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}
          >
            <ul className="mobile-nav-links">
              {NAV_LINKS.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.08 }}
                >
                  <a
                    href={link.href}
                    className="mob-link"
                    data-num={`0${i + 1}`}
                    onClick={e => handleNavClick(e, link.href)}
                  >
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="mobile-menu-footer">
              <a href="mailto:vivekbaraiya1110@gmail.com" className="mob-social">Email</a>
              <a href="https://wa.me/918469221970" target="_blank" rel="noopener noreferrer" className="mob-social">WhatsApp</a>
              <a href="https://www.instagram.com/vivek_.2406?igsh=cTR1OG91NXQxOGk2" target="_blank" rel="noopener noreferrer" className="mob-social">Instagram</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          />
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
