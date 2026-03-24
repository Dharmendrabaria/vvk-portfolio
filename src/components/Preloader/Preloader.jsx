import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './Preloader.css';

const VIVEK   = 'VIVEK';
const BARAIYA = 'BARAIYA';

const Preloader = ({ onComplete }) => {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    // Phase 1 (100ms):  VIVEK letters appear
    const t1 = setTimeout(() => setPhase(1), 100);
    // Phase 2 (400ms):  BARAIYA letters appear
    const t2 = setTimeout(() => setPhase(2), 400);
    // Phase 3 (800ms): Divider line draws in
    const t3 = setTimeout(() => setPhase(3), 800);
    // Phase 4 (1100ms): Tagline fades in
    const t4 = setTimeout(() => setPhase(4), 1100);
    // Exit  (1600ms): Page content revealed
    const t5 = setTimeout(() => onComplete(), 1600);
    return () => {
      clearTimeout(t1); clearTimeout(t2);
      clearTimeout(t3); clearTimeout(t4); clearTimeout(t5);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      <motion.div
        className="vb-preloader"
        key="preloader"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.8, ease: 'easeInOut' }}
      >
        {/* Background atmosphere */}
        <div className="vb-bg-glow" />
        <div className="vb-beam vb-beam--left" />
        <div className="vb-beam vb-beam--right" />

        {/* Centre stage */}
        <div className="vb-stage">
          <h1 className="vb-title" aria-label="VIVEK BARAIYA">
            {/* Word 1 — VIVEK */}
            <span className="vb-word">
              {VIVEK.split('').map((char, i) => (
                <motion.span
                  key={`v-${i}`}
                  initial={{ opacity: 0, y: 22, filter: 'blur(10px)' }}
                  animate={phase >= 1
                    ? { opacity: 1, y: 0, filter: 'blur(0px)' }
                    : {}}
                  transition={{ delay: i * 0.07, duration: 0.55, ease: 'easeOut' }}
                >
                  {char}
                </motion.span>
              ))}
            </span>

            {/* Space */}
            <span className="vb-name-space" aria-hidden="true">&nbsp;</span>

            {/* Word 2 — BARAIYA */}
            <span className="vb-word">
              {BARAIYA.split('').map((char, i) => (
                <motion.span
                  key={`b-${i}`}
                  initial={{ opacity: 0, y: 22, filter: 'blur(10px)' }}
                  animate={phase >= 2
                    ? { opacity: 1, y: 0, filter: 'blur(0px)' }
                    : {}}
                  transition={{ delay: i * 0.06, duration: 0.55, ease: 'easeOut' }}
                >
                  {char}
                </motion.span>
              ))}
            </span>
          </h1>

          {/* Animated divider line */}
          <motion.div
            className="vb-divider"
            initial={{ scaleX: 0 }}
            animate={phase >= 3 ? { scaleX: 1 } : {}}
            transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
          />

          {/* Tagline */}
          <motion.p
            className="vb-subtitle"
            initial={{ opacity: 0, letterSpacing: '0.5em' }}
            animate={phase >= 4
              ? { opacity: 1, letterSpacing: '0.2em' }
              : {}}
            transition={{ duration: 0.9, ease: 'easeOut' }}
          >
            Video Editor &amp; Motion Graphics Designer
          </motion.p>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default Preloader;
