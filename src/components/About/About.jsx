import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import VBLogo from '../VBLogo/VBLogo';
import './About.css';

const SKILLS = [
  'Adobe Premiere Pro', 'After Effects', 'DaVinci Resolve',
  'Final Cut Pro', 'Color Grading', 'Motion Graphics',
  'Sound Design', 'Adobe Audition', 'Cinema 4D', 'Photoshop',
  'Lightroom', 'Color Science',
];

const About = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  const anim = (delay = 0) => ({
    initial: { opacity: 0, y: 40 },
    animate: inView ? { opacity: 1, y: 0 } : {},
    transition: { duration: 0.7, delay, ease: [0.4, 0, 0.2, 1] },
  });

  return (
    <section id="about" className="about section-padded" ref={ref}>
      <div className="container">
        <motion.div className="section-tag" {...anim(0)}>// ABOUT ME</motion.div>
        <motion.h2 className="section-title" {...anim(0.1)}>
          The Storyteller Behind<br />
          the <span className="gradient-text">Timeline</span>
        </motion.h2>

        <div className="about-grid">
          {/* Avatar */}
          <motion.div
            className="about-avatar-side"
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.4, 0, 0.2, 1] }}
          >
            <div className="about-card">
              <img src="/profile.png" alt="Vivek Baraiya" className="about-img" />
              <div className="about-card-glow" />
            </div>
            <div className="about-exp-badge">
              <span className="exp-num">5+</span>
              <span className="exp-label">Years of<br />Experience</span>
            </div>
          </motion.div>

          {/* Text */}
          <motion.div
            className="about-text-side"
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.4, 0, 0.2, 1] }}
          >
            <p className="about-intro">
              Hi, I'm <strong>Vivek Baraiya</strong> — a passionate video editor and cinematographer dedicated to transforming raw footage into compelling visual narratives.
            </p>
            <p className="about-body">
              With expertise across wedding films, brand commercials, music videos, and documentary storytelling, I bring every frame to life with precision, creativity, and a deep eye for cinematic detail.
            </p>

            <div className="skills-section">
              <p className="skills-heading">Tools &amp; Skills</p>
              <div className="skills-grid">
                {SKILLS.map(skill => (
                  <motion.span
                    key={skill}
                    className="skill-tag"
                    whileHover={{ scale: 1.05, borderColor: 'rgba(0,229,255,0.5)' }}
                    transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </div>

            <a
              href="#contact"
              className="btn-primary"
              style={{ width: 'fit-content' }}
              onClick={e => {
                e.preventDefault();
                document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Let's Work Together
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
