import React from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import './Services.css';

const SERVICES = [
  {
    icon: '🎬',
    title: 'Video Editing',
    desc: 'Cinematic storytelling for weddings, brand films, corporate videos, social content and YouTube channels with seamless pacing and emotional impact.',
    tags: ['Wedding Films', 'Brand Videos', 'YouTube'],
    grad: 'rgba(0,229,255,0.08)',
  },
  {
    icon: '🎨',
    title: 'Color Grading',
    desc: 'Professional color correction and cinematic grading in DaVinci Resolve. Custom LUT creation to define your unique visual language.',
    tags: ['DaVinci Resolve', 'LUT Creation', 'Color Science'],
    grad: 'rgba(108,92,255,0.08)',
  },
  {
    icon: '✨',
    title: 'Motion Graphics',
    desc: 'Dynamic animated titles, lower thirds, logo animations, and visual effects that elevate your content to broadcast-quality production.',
    tags: ['After Effects', 'Titles', 'VFX'],
    grad: 'rgba(0,229,255,0.08)',
  },
  {
    icon: '🔊',
    title: 'Sound Design',
    desc: 'Professional audio mixing, music synchronization, dialogue cleanup, and immersive SFX that bring your visuals to life.',
    tags: ['Audio Mix', 'SFX', 'Music Sync'],
    grad: 'rgba(108,92,255,0.08)',
  },
];

const Services = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="services" className="services section-padded" ref={ref}>
      <div className="container">
        <motion.div className="section-tag"
          initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}>
          // WHAT I DO
        </motion.div>
        <motion.h2 className="section-title"
          initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7, delay: 0.1 }}>
          Creative <span className="gradient-text">Services</span>
        </motion.h2>

        <div className="services-grid">
          {SERVICES.map((svc, i) => (
            <motion.div
              key={svc.title}
              className="service-card"
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15 + i * 0.1, ease: [0.4, 0, 0.2, 1] }}
              whileHover={{ y: -8, transition: { duration: 0.25 } }}
              style={{ '--card-grad': svc.grad }}
            >
              <div className="service-icon-wrap">
                <span className="service-icon">{svc.icon}</span>
              </div>
              <h3 className="service-name">{svc.title}</h3>
              <p className="service-desc">{svc.desc}</p>
              <div className="service-tags">
                {svc.tags.map(t => <span key={t}>{t}</span>)}
              </div>
              <div className="service-card-shine" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
