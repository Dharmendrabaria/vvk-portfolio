import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import './Experience.css';

const EXPERIENCES = [
  {
    id: 1,
    role: 'Video Editor & Graphic Designer',
    company: 'Urban Gujarat News',
    period: '2023 – Present',
    icon: '🎬',
    color: '#00F5FF',
    desc: 'Editing high-quality news videos, creating engaging reels, and designing captivating thumbnails and posters for daily news cycles.',
    tools: ['DaVinci Resolve', 'Photoshop', 'Illustrator'],
  },
  {
    id: 2,
    role: 'Freelance Video Editor',
    company: 'Creative Agencies & Creators',
    period: '2021 – 2023',
    icon: '🎞️',
    color: '#7D6CFF',
    desc: 'Produced wedding films, brand commercials, and music videos. Handled end-to-end post-production including color grading and sound design.',
    tools: ['Premiere Pro', 'After Effects', 'DaVinci'],
  },
  {
    id: 3,
    role: 'Motion Graphics Artist',
    company: 'Self-Taught / Independent',
    period: '2019 – 2021',
    icon: '✨',
    color: '#FF6B6B',
    desc: 'Mastered After Effects, creating dynamic titles, lower thirds, and logo animations. Built a strong foundation in visual storytelling.',
    tools: ['After Effects', 'Cinema 4D', 'Blender'],
  },
  {
    id: 4,
    role: 'Content Creator',
    company: 'Social Platforms',
    period: '2018 – 2019',
    icon: '📱',
    color: '#FFD93D',
    desc: 'Built an audience across YouTube & Instagram through high-quality edited content, learning the art of engagement-driven storytelling.',
    tools: ['Premiere Rush', 'CapCut', 'Canva'],
  },
];

const Experience = () => {
  const ref = useRef(null);
  const trackRef = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-20px' });

  return (
    <section id="experience" className="experience section-padded" ref={ref}>
      <div className="container">
        <motion.div
          className="section-tag"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          // MY JOURNEY
        </motion.div>
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          Professional<br />
          <span className="gradient-text">Experience</span>
        </motion.h2>
      </div>

      {/* ── DaVinci Timeline Horizontal Scroll ── */}
      <motion.div
        className="timeline-outer"
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        {/* Timeline ruler (mimics video editing timeline) */}
        <div className="timeline-ruler" aria-hidden="true">
          {Array.from({ length: 20 }).map((_, i) => (
            <div key={i} className="ruler-mark">
              <span className="ruler-label">{String(i).padStart(2, '0')}:00</span>
            </div>
          ))}
        </div>

        {/* Scrollable track */}
        <div className="timeline-track" ref={trackRef}>
          {EXPERIENCES.map((exp, i) => (
            <motion.div
              key={exp.id}
              className="timeline-card"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.12, ease: 'easeOut' }}
              style={{ '--card-accent': exp.color }}
            >
              {/* Clip header (mimics DaVinci clip) */}
              <div className="tc-header">
                <span className="tc-icon">{exp.icon}</span>
                <span className="tc-period">{exp.period}</span>
              </div>

              {/* Clip body */}
              <div className="tc-body">
                <div className="tc-company">{exp.company}</div>
                <h3 className="tc-role">{exp.role}</h3>
                <p className="tc-desc">{exp.desc}</p>
                <div className="tc-tools">
                  {exp.tools.map(t => (
                    <span key={t} className="tc-tool">{t}</span>
                  ))}
                </div>
              </div>

              {/* Clip number (decorative) */}
              <span className="tc-num">0{exp.id}</span>
            </motion.div>
          ))}
        </div>

        {/* Scroll hint arrow (mobile) */}
        <div className="timeline-scroll-hint" aria-hidden="true">
          <span>← Scroll</span>
        </div>
      </motion.div>
    </section>
  );
};

export default Experience;
