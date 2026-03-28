import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { 
  SiCanva
} from 'react-icons/si';
import { 
  RiFilmFill, 
  RiVideoFill, 
  RiMagicLine,
  RiPencilRuler2Line
} from 'react-icons/ri';
import { 
  DiPhotoshop, 
  DiIllustrator 
} from 'react-icons/di';
import './Skills.css';

const SKILLS = [
  { name: 'Premiere Pro', category: 'Video Editing', icon: RiVideoFill, color: '#9999FF' },
  { name: 'After Effects', category: 'Motion Graphics', icon: RiMagicLine, color: '#CF99FF' },
  { name: 'DaVinci Resolve', category: 'Color Grading', icon: RiFilmFill, color: '#FF5C5C' },
  { name: 'Photoshop', category: 'Photo Editing', icon: DiPhotoshop, color: '#31A8FF' },
  { name: 'Illustrator', category: 'Vector Art', icon: DiIllustrator, color: '#FF9A00' },
  { name: 'Canva', category: 'Layout Design', icon: SiCanva, color: '#00C4CC' },
];

const Skills = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="skills" className="skills section-padded" ref={ref}>
      <div className="container">
        <motion.div 
          className="section-tag"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          // MY ARSENAL
        </motion.div>
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          Tools &amp; <span className="gradient-text">Software</span>
        </motion.h2>

        <div className="skills-grid">
          {SKILLS.map((skill, _i) => (
            <motion.div
              key={skill.name}
              className="skill-card"
              style={{ '--skill-accent': skill.color }}
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.15 + _i * 0.1 }}
              whileHover={{ scale: 1.02, x: 5, transition: { duration: 0.2 } }}
              data-cursor-click="true"
            >
              <div className="skill-icon-wrap" style={{ color: skill.color }}>
                <skill.icon size={36} />
              </div>
              <div className="skill-info">
                <h3 className="skill-name">{skill.name}</h3>
                <p className="skill-cat">{skill.category}</p>
              </div>
              <div className="skill-track-line" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
