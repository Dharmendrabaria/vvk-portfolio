import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import './Experience.css';

const EXPERIENCES = [
  {
    id: 1,
    role: 'Video Editor & Graphic Designer',
    company: 'Urban Gujarat News',
    period: '2023 – Present',
    desc: 'Editing high-quality news videos, creating engaging reels, and designing captivating thumbnails and posters for daily news cycles.'
  },
  {
    id: 2,
    role: 'Freelance Video Editor',
    company: 'Creative Agencies & Creators',
    period: '2021 – 2023',
    desc: 'Produced wedding films, brand commercials, and music videos. Handled end-to-end post-production including color grading and sound design.'
  },
  {
    id: 3,
    role: 'Motion Graphics Artist',
    company: 'Self-Taught / Independent',
    period: '2019 – 2021',
    desc: 'Mastered After Effects, creating dynamic titles, lower thirds, and logo animations. Built a strong foundation in visual storytelling.'
  }
];

const Experience = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-20px' });

  return (
    <section id="experience" className="experience section-padded" ref={ref}>
      <div className="container exp-container">
        {/* Left: Headers */}
        <div className="exp-header">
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

        {/* Right: Clean modern timeline */}
        <div className="exp-timeline">
          {EXPERIENCES.map((exp, i) => (
            <motion.div
              key={exp.id}
              className="exp-item"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.1, ease: 'easeOut' }}
            >
              {/* Vertical line indicator */}
              <div className="exp-indicator">
                <div className="exp-dot" />
                {i !== EXPERIENCES.length - 1 && <div className="exp-line" />}
              </div>
              
              <div className="exp-content">
                <div className="exp-meta">
                  <span className="exp-period">{exp.period}</span>
                  <span className="exp-company">{exp.company}</span>
                </div>
                <h3 className="exp-role">{exp.role}</h3>
                <p className="exp-desc">{exp.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
