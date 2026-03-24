import React, { useRef } from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { RiPlayFill, RiArrowRightLine } from 'react-icons/ri';
import './Hero.css';

const STATS = [
  { num: 50, label: 'Projects' },
  { num: 5,  label: 'Yrs Exp'  },
  { num: 30, label: 'Clients'  },
];

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.4, 0, 0.2, 1] } },
};

const Hero = () => {
  const tiltRef = useRef(null);
  
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 20 });
  
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["12deg", "-12deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-12deg", "12deg"]);
  
  const handleMouseMove = (e) => {
    if (!tiltRef.current) return;
    const rect = tiltRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = (mouseX / width) - 0.5;
    const yPct = (mouseY / height) - 0.5;
    x.set(xPct);
    y.set(yPct);
  };
  
  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <section id="hero" className="hero">
      <div className="hero-background">
        <div className="hero-blur-circle blur-1" />
        <div className="hero-blur-circle blur-2" />
        <div className="hero-noise" />
      </div>

      <div className="hero-grid">
        {/* ---- LEFT: CONTENT ---- */}
        <motion.div
          className="hero-content"
          variants={containerVariants}
          initial="hidden"
          animate="show"
        >
          <motion.div className="hero-badge" variants={itemVariants}>
            <span className="badge-dot" />
            <span>Available for Projects</span>
          </motion.div>

          <motion.h1 className="hero-title" variants={itemVariants}>
            CR <span className="title-outline">A</span> FTING<br />
            <span className="gradient-text">STORIES</span> <span className="title-thin">IN 4K</span>
          </motion.h1>

          <motion.p className="hero-subtitle" variants={itemVariants}>
            Elevating visual narratives through high-end cinematic editing and state-of-the-art motion graphics.
          </motion.p>

          <motion.div className="hero-actions" variants={itemVariants}>
            <a href="#portfolio" className="btn-primary-sc"
              onClick={e => { e.preventDefault(); document.querySelector('#portfolio')?.scrollIntoView({ behavior: 'smooth' }); }}>
              <RiPlayFill size={20} />
              Explore Works
            </a>
            <a href="#contact" className="btn-outline-sc"
              onClick={e => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }); }}>
              Let's Connect
              <RiArrowRightLine size={18} />
            </a>
          </motion.div>

          {/* New refined stats */}
          <motion.div className="hero-stats-new" variants={itemVariants}>
            {STATS.map((s, i) => (
              <div key={s.label} className="stat-box-sc">
                <span className="stat-box-num">{s.num}+</span>
                <span className="stat-box-label">{s.label}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* ---- RIGHT: PROFILE IMAGE WITH 3D TILT ---- */}
        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="visual-container">
            <motion.div 
              className="hero-image-wrapper-new"
              ref={tiltRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              style={{ rotateX, rotateY, perspective: 1200 }}
            >
              <div className="hero-image-inner-new">
                <img src="/profile.png" alt="Vivek Baraiya" className="hero-profile-img-new" />
                <div className="image-overlay-cinematic" />
              </div>
              <div className="hero-floating-tag tag-1">CINEMATOGRAPHER</div>
              <div className="hero-floating-tag tag-2">DA VINCI RESOLVE</div>
            </motion.div>
            
            {/* Decorative shutter elements */}
            <div className="shutter-decoration s-top" />
            <div className="shutter-decoration s-bottom" />
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="scroll-hint"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
      >
        <motion.div
          className="scroll-line"
          animate={{ scaleY: [1, 0.4, 1], opacity: [1, 0.3, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
        <span className="scroll-text">SCROLL</span>
      </motion.div>
    </section>
  );
};

export default Hero;
