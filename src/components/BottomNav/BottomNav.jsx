import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  RiHome5Line, RiHome5Fill, 
  RiBriefcase4Line, RiBriefcase4Fill,
  RiBrushLine, RiBrushFill,
  RiFileList3Line, RiFileList3Fill,
  RiMailLine, RiMailFill 
} from 'react-icons/ri';
import './BottomNav.css';

const navItems = [
  { id: '#hero',      iconLine: RiHome5Line,       iconFill: RiHome5Fill,       label: 'Home' },
  { id: '#about',     iconLine: RiFileList3Line,   iconFill: RiFileList3Fill,   label: 'About' },
  { id: '#portfolio', iconLine: RiBriefcase4Line,  iconFill: RiBriefcase4Fill,  label: 'Portfolio' },
  { id: '#services',  iconLine: RiBrushLine,       iconFill: RiBrushFill,       label: 'Services' },
  { id: '#contact',   iconLine: RiMailLine,        iconFill: RiMailFill,        label: 'Contact' },
];

const BottomNav = () => {
  const [active, setActive] = useState('#hero');

  useEffect(() => {
    // Basic Intersection Observer to update active state
    const sections = document.querySelectorAll('section[id]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setActive(`#${entry.target.id}`);
          }
        });
      },
      { threshold: 0.3 }
    );
    
    sections.forEach(sec => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleClick = (e, id) => {
    e.preventDefault();
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
    setActive(id);
  };

  return (
    <div className="bottom-nav">
      {navItems.map(item => {
        const isActive = active === item.id;
        const Icon = isActive ? item.iconFill : item.iconLine;
        return (
          <a
            key={item.id}
            href={item.id}
            className={`bottom-nav-item ${isActive ? 'active' : ''}`}
            onClick={(e) => handleClick(e, item.id)}
            data-cursor-click="true"
          >
            <motion.div 
              className="bottom-nav-icon"
              whileTap={{ scale: 0.8 }}
              animate={isActive ? { y: -4 } : { y: 0 }}
            >
              <Icon size={24} />
            </motion.div>
            <span className="bottom-nav-label">{item.label}</span>
            {isActive && (
              <motion.div 
                className="bottom-nav-indicator" 
                layoutId="bottom-nav-indicator"
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              />
            )}
          </a>
        );
      })}
    </div>
  );
};

export default BottomNav;
