import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './Preloader.css';

const Preloader = ({ onComplete }) => {
  const [phase, setPhase] = useState(0);
  // phase 0=init, 1=line draws, 2=VIVEK, 3=BARAIYA, 4=role, 5=bar-fills, 6=done

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 200);   // grid line
    const t2 = setTimeout(() => setPhase(2), 500);   // VIVEK
    const t3 = setTimeout(() => setPhase(3), 900);   // BARAIYA
    const t4 = setTimeout(() => setPhase(4), 1300);  // role text
    const t5 = setTimeout(() => setPhase(5), 1600);  // progress bar
    const t6 = setTimeout(() => onComplete(), 2200); // exit
    return () => { [t1,t2,t3,t4,t5,t6].forEach(clearTimeout); };
  }, [onComplete]);

  const VIVEK   = 'VIVEK';
  const BARAIYA = 'BARAIYA';

  return (
    <AnimatePresence>
      <motion.div
        key="preloader"
        className="vb-preloader"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, scale: 1.04 }}
        transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
      >
        {/* Atmospheric glows */}
        <div className="vb-bg-glow" />
        <div className="vb-atm-1" />
        <div className="vb-atm-2" />
        <div className="vb-atm-3" />

        {/* Film-strip sides */}
        <div className="vb-film-left">
          {Array.from({ length: 14 }).map((_, i) => <div key={i} className="vb-film-hole" />)}
        </div>
        <div className="vb-film-right">
          {Array.from({ length: 14 }).map((_, i) => <div key={i} className="vb-film-hole" />)}
        </div>

        {/* Centre stage */}
        <div className="vb-stage">
          {/* Top bar — draws in */}
          <motion.div
            className="vb-top-bar"
            initial={{ scaleX: 0 }}
            animate={phase >= 1 ? { scaleX: 1 } : {}}
            transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
          />

          <h1 className="vb-title" aria-label="VIVEK BARAIYA">
            {/* VIVEK */}
            <span className="vb-word">
              {VIVEK.split('').map((ch, i) => (
                <motion.span
                  key={`v-${i}`}
                  initial={{ opacity: 0, y: 30 }}
                  animate={phase >= 2 ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: i * 0.07, duration: 0.55, ease: 'easeOut' }}
                >
                  {ch}
                </motion.span>
              ))}
            </span>

            <span className="vb-space" aria-hidden="true">&nbsp;</span>

            {/* BARAIYA — gradient */}
            <span className="vb-word vb-word--accent">
              {BARAIYA.split('').map((ch, i) => (
                <motion.span
                  key={`b-${i}`}
                  initial={{ opacity: 0, y: 30 }}
                  animate={phase >= 3 ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: i * 0.06, duration: 0.55, ease: 'easeOut' }}
                >
                  {ch}
                </motion.span>
              ))}
            </span>
          </h1>

          {/* Divider */}
          <div className="vb-divider-wrap">
            <motion.div
              className="vb-divider"
              initial={{ scaleX: 0 }}
              animate={phase >= 3 ? { scaleX: 1 } : {}}
              transition={{ duration: 0.65, ease: [0.4, 0, 0.2, 1] }}
            />
          </div>

          {/* Role subtitle */}
          <motion.p
            className="vb-subtitle"
            initial={{ opacity: 0, y: 12 }}
            animate={phase >= 4 ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            Video Editor &amp; Motion Graphics Designer
          </motion.p>

          {/* Animated loading pills */}
          <motion.div
            className="vb-pills"
            initial={{ opacity: 0 }}
            animate={phase >= 5 ? { opacity: 1 } : {}}
            transition={{ duration: 0.4 }}
          >
            {['DaVinci Resolve', 'After Effects', 'Premiere Pro'].map((tool, i) => (
              <motion.span
                key={tool}
                className="vb-pill"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={phase >= 5 ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: i * 0.12, duration: 0.4 }}
              >
                {tool}
              </motion.span>
            ))}
          </motion.div>
        </div>

        {/* Bottom progress bar */}
        <motion.div
          className="vb-progress"
          initial={{ scaleX: 0 }}
          animate={phase >= 1 ? { scaleX: 1 } : {}}
          transition={{ duration: 1.8, ease: 'easeInOut' }}
        />
      </motion.div>
    </AnimatePresence>
  );
};

export default Preloader;
