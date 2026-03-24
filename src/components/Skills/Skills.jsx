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
  { name: 'Premiere Pro', icon: RiVideoFill, color: '#9999FF' },
  { name: 'After Effects', icon: RiMagicLine, color: '#9999FF' },
  { name: 'CapCut', icon: RiFilmFill, color: '#FFFFFF' },
  { name: 'Photoshop', icon: DiPhotoshop, color: '#31A8FF' },
  { name: 'Illustrator', icon: DiIllustrator, color: '#FF9A00' },
  { name: 'Canva', icon: SiCanva, color: '#00C4CC' },
  { name: 'Design', icon: RiPencilRuler2Line, color: '#FF6C5C' },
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
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.15 + _i * 0.1 }}
              whileHover={{ y: -8, scale: 1.05, transition: { duration: 0.2 } }}
              data-cursor-click="true"
            >
              <div 
                className="skill-icon" 
                style={{ color: skill.color, textShadow: `0 0 20px ${skill.color}55` }}
              >
                <skill.icon size={64} />
              </div>
              <h3 className="skill-name">{skill.name}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
