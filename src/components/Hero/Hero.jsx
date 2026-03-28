import React, { useRef, useEffect, useCallback, useState } from 'react';
import { motion, useMotionValue, useTransform, useSpring, animate, useInView } from 'framer-motion';
import { RiPlayFill, RiArrowRightLine } from 'react-icons/ri';
import './Hero.css';

const STATS = [
  { num: 50, label: 'Projects' },
  { num: 5,  label: 'Yrs Exp'  },
  { num: 30, label: 'Clients'  },
];

/* ─── 3 related cinematic videos used as background loop ─── */
const BG_VIDEOS = [
  'https://cdn.pixabay.com/video/2019/04/24/23011-332483103_large.mp4', // Cinematic timeline/editing
  'https://cdn.pixabay.com/video/2021/08/04/83866-584742514_large.mp4', // Studio lighting
  'https://cdn.pixabay.com/video/2020/02/20/32628-393282245_large.mp4', // Lens abstract
];

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.75, ease: [0.4, 0, 0.2, 1] } },
};

/* ─── Animated Counter for Stats ─── */
const AnimatedCounter = ({ from, to }) => {
  const nodeRef = useRef(null);
  const inView = useInView(nodeRef, { once: true, margin: '-50px' });

  useEffect(() => {
    if (inView && nodeRef.current) {
      animate(from, to, {
        duration: 2,
        ease: 'easeOut',
        onUpdate: (latest) => {
          if (nodeRef.current) {
            nodeRef.current.textContent = Math.round(latest);
          }
        }
      });
    }
  }, [from, to, inView]);

  return <span ref={nodeRef}>{from}</span>;
};

/* ─── Magnetic Button ─── */
const MagneticBtn = ({ children, className, href, onClick }) => {
  const btnRef  = useRef(null);
  const isTouch = useRef(window.matchMedia('(hover: none) and (pointer: coarse)').matches);

  const handleMouseMove = useCallback((e) => {
    if (isTouch.current || !btnRef.current) return;
    const rect = btnRef.current.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width  / 2)) * 0.35;
    const dy = (e.clientY - (rect.top  + rect.height / 2)) * 0.35;
    btnRef.current.style.transform = `translate(${dx}px, ${dy}px)`;
  }, []);

  const handleMouseLeave = useCallback(() => {
    if (isTouch.current || !btnRef.current) return;
    btnRef.current.style.transform = 'translate(0px, 0px)';
  }, []);

  return (
    <a
      ref={btnRef}
      href={href}
      className={`magnetic-btn ${className}`}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </a>
  );
};

/* ─── Background Video Slider ─── */
const HeroBgSlider = () => {
  const [active, setActive] = useState(0);

  useEffect(() => {
    // Switch video every 7 seconds
    const id = setInterval(() => {
      setActive(prev => (prev + 1) % BG_VIDEOS.length);
    }, 7000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="hero-bg-slider" aria-hidden="true">
      {BG_VIDEOS.map((src, i) => (
        <video
          key={i}
          className={`hero-bg-video ${i === active ? 'hero-bg-video--active' : ''}`}
          src={src}
          autoPlay
          loop
          muted
          playsInline
        />
      ))}
      <div className="hero-bg-overlay" />
    </div>
  );
};

const Hero = () => {
  const tiltRef = useRef(null);
  const isTouch = useRef(window.matchMedia('(hover: none) and (pointer: coarse)').matches);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 20 });
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['10deg', '-10deg']);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-10deg', '10deg']);

  const handleMouseMove = (e) => {
    if (isTouch.current || !tiltRef.current) return;
    const rect = tiltRef.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width  - 0.5);
    y.set((e.clientY - rect.top)  / rect.height - 0.5);
  };
  const handleMouseLeave = () => { x.set(0); y.set(0); };

  return (
    <section id="hero" className="hero">
      {/* Cinematic sliding background */}
      <HeroBgSlider />

      {/* Original blur circles + noise (layered ON TOP of slider) */}
      <div className="hero-background">
        <div className="hero-blur-circle blur-1" />
        <div className="hero-blur-circle blur-2" />
        <div className="hero-noise" />
      </div>

      <div className="hero-grid">
        {/* ── LEFT: CONTENT ── */}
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
            <span className="title-line-1">
              <span className="gradient-text">ORIGINAL</span>
            </span>
            <span className="title-line-2">
              CINEMATIC<br />
              <span className="title-outline-word">VISION</span>
            </span>
            <span className="title-tag">IN 4K</span>
          </motion.h1>

          <motion.p className="hero-subtitle" variants={itemVariants}>
            Elevating visual narratives through high-end cinematic editing,
            professional color grading &amp; state-of-the-art motion graphics.
          </motion.p>

          <motion.div className="hero-actions" variants={itemVariants}>
            <MagneticBtn
              href="#portfolio"
              className="btn-primary-sc"
              onClick={e => { e.preventDefault(); document.querySelector('#portfolio')?.scrollIntoView({ behavior: 'smooth' }); }}
            >
              <RiPlayFill size={20} />
              Explore Works
            </MagneticBtn>
            <MagneticBtn
              href="#contact"
              className="btn-outline-sc"
              onClick={e => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }); }}
            >
              Let's Connect
              <RiArrowRightLine size={18} />
            </MagneticBtn>
          </motion.div>

          <motion.div className="hero-stats-new" variants={itemVariants}>
            {STATS.map((s) => (
              <div key={s.label} className="stat-box-sc">
                <span className="stat-box-num">
                  <AnimatedCounter from={0} to={s.num} />+
                </span>
                <span className="stat-box-label">{s.label}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* ── RIGHT: PROFILE IMAGE WITH 3D TILT ── */}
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

            <div className="shutter-decoration s-top" />
            <div className="shutter-decoration s-bottom" />

            {/* Ambient ring glow behind card */}
            <div className="hero-card-glow" aria-hidden="true" />
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="scroll-hint"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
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
