import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { RiInstagramLine, RiYoutubeLine, RiWhatsappLine, RiLinkedinLine, RiMailLine, RiMapPinLine, RiCameraLensLine } from 'react-icons/ri';
import './Footer.css';

const SOCIALS = [
  { icon: <RiInstagramLine size={22} />, href: 'https://www.instagram.com/vivek_.2406?igsh=cTR1OG91NXQxOGk2', label: 'Instagram', color: '#E1306C' },
  { icon: <RiYoutubeLine   size={22} />, href: 'https://youtube.com/@vivekbaraiya',   label: 'YouTube',   color: '#FF0000' },
  { icon: <RiWhatsappLine  size={22} />, href: 'https://wa.me/918469221970',          label: 'WhatsApp',  color: '#25D366' },
  { icon: <RiLinkedinLine  size={22} />, href: 'https://linkedin.com/in/vivekbaraiya', label: 'LinkedIn',  color: '#0A66C2' },
];

const LINKS = [
  ['Home', '#hero'], ['About', '#about'], ['Portfolio', '#portfolio'],
  ['Services', '#services'], ['Experience', '#experience'], ['Contact', '#contact'],
];

const Footer = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <footer id="footer" className="footer" ref={ref}>
      {/* Big ambient glow */}
      <div className="footer-glow" aria-hidden="true" />

      {/* ── Top CTA row ── */}
      <div className="footer-cta-row">
        <div className="container footer-cta-inner">
          <motion.div
            className="footer-cta-text"
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <span className="footer-eyebrow">// LET'S CREATE SOMETHING ICONIC</span>
            <h2 className="footer-cta-title">
              Have a project<br />
              in <span className="gradient-text">mind?</span>
            </h2>
          </motion.div>

          <motion.div
            className="footer-cta-action"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <a href="mailto:vivekbaraiya1110@gmail.com" className="footer-mail-btn">
              <RiMailLine size={20} />
              <span>vivekbaraiya1110@gmail.com</span>
            </a>
            <div className="footer-location">
              <RiMapPinLine size={16} />
              <span>Ahmedabad, Gujarat, India</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* ── Divider with logo ── */}
      <div className="footer-divider-row">
        <div className="footer-divider-line" />
        <div className="footer-logo-center">
          <RiCameraLensLine size={22} />
          <span>VB</span>
        </div>
        <div className="footer-divider-line" />
      </div>

      {/* ── Main footer grid ── */}
      <div className="container footer-grid">
        {/* Brand */}
        <motion.div
          className="footer-brand"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <div className="footer-brand-name">VIVEK<br /><span className="gradient-text">BARAIYA</span></div>
          <p className="footer-brand-desc">
            Cinematic video editor &amp; motion graphics designer crafting frame-perfect stories since 2019.
          </p>
          {/* Socials */}
          <div className="footer-socials">
            {SOCIALS.map(s => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-icon"
                aria-label={s.label}
                style={{ '--social-clr': s.color }}
              >
                {s.icon}
              </a>
            ))}
          </div>
        </motion.div>

        {/* Quick links */}
        <motion.div
          className="footer-links-col"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          <h3 className="footer-col-title">Quick Links</h3>
          <ul className="footer-links">
            {LINKS.map(([label, href]) => (
              <li key={label}>
                <a
                  href={href}
                  className="footer-link"
                  onClick={e => {
                    e.preventDefault();
                    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  <span className="footer-link-arrow">→</span> {label}
                </a>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Skills */}
        <motion.div
          className="footer-skills-col"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.4 }}
        >
          <h3 className="footer-col-title">Expertise</h3>
          <div className="footer-tags">
            {['DaVinci Resolve', 'Premiere Pro', 'After Effects', 'Color Grading', 'Motion Graphics', '4K Editing', 'Wedding Films', 'Brand Videos'].map(t => (
              <span key={t} className="footer-tag">{t}</span>
            ))}
          </div>
        </motion.div>
      </div>

      {/* ── Bottom bar ── */}
      <div className="footer-bottom">
        <p className="footer-copy">
          © {new Date().getFullYear()} <strong>VIVEK BARAIYA</strong>. ALL RIGHTS RESERVED. CRAFTED WITH ❤️ IN GUJARAT.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
