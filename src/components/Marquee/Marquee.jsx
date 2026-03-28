import React, { useRef, useEffect } from 'react';
import './Marquee.css';

const ITEMS = [
  'CINEMATIC EDITING',
  'COLOR GRADING',
  'MOTION GRAPHICS',
  'DAVINCI RESOLVE',
  '4K PRODUCTION',
  'VISUAL STORYTELLING',
  'SOUND DESIGN',
  'PREMIERE PRO',
  'AFTER EFFECTS',
  'WEDDING FILMS',
];

const Marquee = ({ reversed = false, speed = 40 }) => {
  // Duplicate items to ensure seamless loop
  const allItems = [...ITEMS, ...ITEMS];

  return (
    <div className="marquee-section" aria-hidden="true">
      <div className="marquee-blur marquee-blur-left" />
      <div className="marquee-blur marquee-blur-right" />
      <div
        className={`marquee-track ${reversed ? 'marquee-track--reversed' : ''}`}
        style={{ animationDuration: `${speed}s` }}
      >
        {allItems.map((item, i) => (
          <span key={i} className="marquee-item">
            <span className="marquee-dot">◆</span>
            {item}
          </span>
        ))}
      </div>
    </div>
  );
};

export default Marquee;
