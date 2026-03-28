import React, { useRef, useState, useCallback, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import './ColorGradeSlider.css';

const ColorGradeSlider = () => {
  const sliderRef = useRef(null);
  const containerRef = useRef(null);
  const [sliderPos, setSliderPos] = useState(50); // percentage
  const [isDragging, setIsDragging] = useState(false);
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: '-10%' });

  const updateSlider = useCallback((clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const pct = Math.min(Math.max((x / rect.width) * 100, 2), 98);
    setSliderPos(pct);
  }, []);

  const onMouseDown = (e) => {
    e.preventDefault();
    setIsDragging(true);
    updateSlider(e.clientX);
  };

  const onTouchStart = (e) => {
    setIsDragging(true);
    updateSlider(e.touches[0].clientX);
  };

  useEffect(() => {
    const onMouseMove = (e) => { if (isDragging) updateSlider(e.clientX); };
    const onTouchMove = (e) => { if (isDragging) updateSlider(e.touches[0].clientX); };
    const onEnd = () => setIsDragging(false);

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mouseup', onEnd);
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend', onEnd);
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onEnd);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onEnd);
    };
  }, [isDragging, updateSlider]);

  return (
    <section id="color-grade" className="cg-section section-padded" ref={sectionRef}>
      <div className="container">
        <motion.div
          className="section-tag"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          // COLOR GRADING
        </motion.div>
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          RAW vs <span className="gradient-text">Cinematic</span>
        </motion.h2>
        <motion.p
          className="cg-subtitle"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          Drag the handle to see how a flat LOG footage transforms into a cinematic masterpiece with DaVinci Resolve color grading.
        </motion.p>

        <motion.div
          className="cg-slider-wrap"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.25 }}
          ref={containerRef}
          onMouseDown={onMouseDown}
          onTouchStart={onTouchStart}
          style={{ cursor: isDragging ? 'ew-resize' : 'col-resize' }}
          aria-label="Color grading before and after comparison slider"
          role="slider"
          aria-valuenow={Math.round(sliderPos)}
          aria-valuemin={2}
          aria-valuemax={98}
        >
          {/* AFTER — Cinematic (base layer, full width) */}
          <div className="cg-after cg-panel" />

          {/* BEFORE — RAW/LOG (clipped layer) */}
          <div
            className="cg-before cg-panel"
            style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
          />

          {/* Divider Line */}
          <div
            className="cg-divider"
            style={{ left: `${sliderPos}%` }}
            ref={sliderRef}
          >
            <div className="cg-handle">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M8 12L4 8M8 12L4 16M8 12H2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M16 12L20 8M16 12L20 16M16 12H22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>

          {/* Labels */}
          <div className="cg-label cg-label-before">
            <span>RAW / LOG</span>
          </div>
          <div className="cg-label cg-label-after">
            <span>COLOR GRADED</span>
          </div>
        </motion.div>

        {/* Info Pills */}
        <motion.div
          className="cg-info-pills"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          {['DaVinci Resolve', 'Primary Wheels', 'Curves', 'LUTs Applied', 'Skin Tone Match'].map(pill => (
            <span key={pill} className="cg-pill">{pill}</span>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ColorGradeSlider;
