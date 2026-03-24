import React from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { RiInstagramLine, RiYoutubeLine, RiWhatsappLine, RiLinkedinLine, RiMailLine } from 'react-icons/ri';
import './Footer.css';

const SOCIALS = [
  { icon: <RiInstagramLine size={24} />, href: 'https://instagram.com/vivekbaraiya', label: 'Instagram' },
  { icon: <RiYoutubeLine size={24} />, href: 'https://youtube.com/@vivekbaraiya', label: 'YouTube' },
  { icon: <RiWhatsappLine size={24} />, href: 'https://wa.me/919876543210', label: 'WhatsApp' },
  { icon: <RiLinkedinLine size={24} />, href: 'https://linkedin.com/in/vivekbaraiya', label: 'LinkedIn' },
];

const Footer = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <footer id="footer" className="footer" ref={ref}>
      <div className="footer-inner">
        <motion.div 
          className="footer-cta"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="footer-cta-title">
            Have a project in mind?<br/>
            Let's <span className="gradient-text">Work Together</span>.
          </h2>
          <a href="mailto:vivekbaraiya@gmail.com" className="footer-mail-btn">
            <RiMailLine size={22} className="mail-icon"/> vivekbaraiya@gmail.com
          </a>
        </motion.div>

        <motion.div 
          className="footer-socials"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {SOCIALS.map(s => (
            <a key={s.label} href={s.href}
               target="_blank" rel="noopener noreferrer"
               className="footer-social-icon" aria-label={s.label}>
               {s.icon}
            </a>
          ))}
        </motion.div>
      </div>

      <div className="footer-bottom">
        <p className="footer-copy">
          &copy; {new Date().getFullYear()} <strong>VIVEK BARAIYA</strong>. ALL RIGHTS RESERVED.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
