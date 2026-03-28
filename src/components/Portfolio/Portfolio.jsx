import React, { useState, useRef, useCallback, useEffect } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { RiPlayFill } from 'react-icons/ri';
import './Portfolio.css';

const PROJECTS = [
  {
    id: 1, category: 'wedding',
    title: 'Aarav & Priya — Eternal Moments',
    cat: 'Wedding Film',
    desc: 'A cinematic 4K wedding film capturing the emotions of a royal Rajasthani ceremony.',
    tags: ['DaVinci Resolve', 'Color Grade', 'Drone'],
    thumb: 'wedding',
    featured: false,
  },
  {
    id: 2, category: 'brand',
    title: 'Luminary Co. — Brand Identity',
    cat: 'Brand Film',
    desc: 'High-end 60-second commercial with motion graphics, typography animation, and cinematic grading.',
    tags: ['After Effects', 'Motion Graphics', 'Commercial'],
    thumb: 'brand',
    featured: true,
  },
  {
    id: 3, category: 'music',
    title: 'Rohit Sharma — "Lamhe" Official MV',
    cat: 'Music Video',
    desc: 'Emotionally driven music video with rhythmic cuts, VFX transitions, and a signature cinematic palette.',
    tags: ['Premiere Pro', 'VFX', 'Coloring'],
    thumb: 'music',
  },
  {
    id: 4, category: 'brand',
    title: 'TechVision — Product Launch',
    cat: 'Corporate',
    desc: 'Corporate event highlight film with clean kinetic titles and sharp sound design.',
    tags: ['Premiere Pro', 'Titles', 'Audio Mix'],
    thumb: 'corp',
  },
  {
    id: 5, category: 'wedding',
    title: 'Voices of Gujarat — Short Doc',
    cat: 'Documentary',
    desc: '20-minute documentary exploring artisan craftsmanship with careful sound design and archival imagery.',
    tags: ['Final Cut Pro', 'Sound Design', 'Documentary'],
    thumb: 'doc',
  },
  {
    id: 6, category: 'music',
    title: 'InstaReels — Content Package',
    cat: 'Social Media',
    desc: '30 short-form Reels and YouTube Shorts edited for peak engagement with trending transitions.',
    tags: ['Premiere Pro', 'Reels', 'Shorts'],
    thumb: 'social',
  },
];

const FILTERS = [
  { label: 'All',     value: 'all'     },
  { label: 'Wedding', value: 'wedding' },
  { label: 'Brand',   value: 'brand'   },
  { label: 'Music',   value: 'music'   },
];

const THUMB_STYLES = {
  wedding: 'linear-gradient(135deg,#1a0828,#3d1a5e,rgba(108,92,255,0.3))',
  brand:   'linear-gradient(135deg,#001a2e,#003d5e,rgba(0,229,255,0.2))',
  music:   'linear-gradient(135deg,#1a1000,#3d2800,rgba(255,140,0,0.2))',
  corp:    'linear-gradient(135deg,#0a1a1a,#0d3d3d,rgba(0,229,255,0.15))',
  doc:     'linear-gradient(135deg,#0d1a0a,#1a3d10,rgba(68,255,0,0.12))',
  social:  'linear-gradient(135deg,#1a0a1a,#3d1040,rgba(255,0,255,0.15))',
};

/* ─── Parallax Card ─── */
const ParallaxCard = ({ proj, i }) => {
  const cardRef = useRef(null);
  const thumbRef = useRef(null);
  const isTouch = useRef(false);

  useEffect(() => {
    isTouch.current = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
  }, []);

  const handleMouseMove = useCallback((e) => {
    if (isTouch.current || !cardRef.current || !thumbRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5; // -0.5 to 0.5
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    // Parallax: image moves opposite direction of mouse (depth effect)
    thumbRef.current.style.transform = `translate3d(${xPct * -12}px, ${yPct * -12}px, 0) scale(1.12)`;
  }, []);

  const handleMouseLeave = useCallback(() => {
    if (isTouch.current || !thumbRef.current) return;
    thumbRef.current.style.transform = 'translate3d(0,0,0) scale(1.05)';
  }, []);

  return (
    <motion.div
      ref={cardRef}
      className={`port-card ${proj.featured ? 'port-card--featured' : ''}`}
      layout
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.88 }}
      transition={{ duration: 0.4, delay: i * 0.05 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      data-cursor-play="true"
    >
      {/* Thumbnail with parallax inner */}
      <div className="port-thumb-wrap">
        <div
          ref={thumbRef}
          className="port-thumb port-thumb-parallax"
          style={{ background: THUMB_STYLES[proj.thumb] }}
        />
        <div className="port-overlay" />
        <button className="port-play-btn" aria-label={`Watch ${proj.title}`}>
          <RiPlayFill size={22} />
        </button>
        {proj.featured && <span className="port-badge">Featured</span>}
      </div>

      {/* Info */}
      <div className="port-info">
        <div className="port-cat">{proj.cat}</div>
        <h3 className="port-title">{proj.title}</h3>
        <p className="port-desc">{proj.desc}</p>
        <div className="port-tags">
          {proj.tags.map(t => <span key={t}>{t}</span>)}
        </div>
      </div>
    </motion.div>
  );
};

const Portfolio = () => {
  const [filter, setFilter] = useState('all');
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  const filtered = filter === 'all'
    ? PROJECTS
    : PROJECTS.filter(p => p.category === filter);

  return (
    <section id="portfolio" className="portfolio section-padded" ref={ref}>
      <div className="container">
        <motion.div className="section-tag"
          initial={{ opacity:0, y:20 }} animate={inView ? { opacity:1,y:0 } : {}} transition={{ duration:0.6 }}>
          // PORTFOLIO
        </motion.div>
        <motion.h2 className="section-title"
          initial={{ opacity:0, y:30 }} animate={inView ? { opacity:1,y:0 } : {}} transition={{ duration:0.7, delay:0.1 }}>
          Featured <span className="gradient-text">Work</span>
        </motion.h2>

        {/* Filter Buttons */}
        <motion.div className="port-filters"
          initial={{ opacity:0, y:20 }} animate={inView ? { opacity:1,y:0 } : {}} transition={{ duration:0.6, delay:0.15 }}>
          {FILTERS.map(f => (
            <button
              key={f.value}
              className={`filter-btn ${filter === f.value ? 'filter-btn--active' : ''}`}
              onClick={() => setFilter(f.value)}
            >
              {f.label}
            </button>
          ))}
        </motion.div>

        {/* Work Grid */}
        <motion.div className="port-grid" layout>
          <AnimatePresence mode="popLayout">
            {filtered.map((proj, i) => (
              <ParallaxCard key={proj.id} proj={proj} i={i} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Portfolio;
