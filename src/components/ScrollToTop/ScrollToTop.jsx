import React, { useState, useEffect, useRef } from 'react';
import './ScrollToTop.css';

const ScrollToTop = () => {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);
  const circleRef = useRef(null);
  const RADIUS = 20;
  const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? scrollTop / docHeight : 0;
      setProgress(pct);
      setVisible(scrollTop > 300);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleClick = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const dashOffset = CIRCUMFERENCE * (1 - progress);

  return (
    <button
      id="scroll-to-top-btn"
      className={`stt-btn ${visible ? 'stt-btn--visible' : ''}`}
      onClick={handleClick}
      aria-label="Scroll to top"
      title="Back to top"
    >
      {/* SVG progress ring */}
      <svg className="stt-ring" width="52" height="52" viewBox="0 0 52 52">
        {/* Track (background ring) */}
        <circle
          cx="26" cy="26" r={RADIUS}
          className="stt-track"
        />
        {/* Progress fill */}
        <circle
          ref={circleRef}
          cx="26" cy="26" r={RADIUS}
          className="stt-progress"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={dashOffset}
          style={{ strokeDashoffset: dashOffset }}
        />
      </svg>

      {/* Arrow icon */}
      <span className="stt-arrow" aria-hidden="true">
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path d="M7 12V2M2 7L7 2L12 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </span>
    </button>
  );
};

export default ScrollToTop;
