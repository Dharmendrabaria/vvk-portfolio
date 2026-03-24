import React, { useEffect, useState } from 'react';
import { motion, useSpring } from 'framer-motion';
import './CustomCursor.css';

const CustomCursor = () => {
  const [hoveredText, setHoveredText] = useState('');
  const [visible, setVisible] = useState(false);

  const cursorX = useSpring(0, { damping: 40, stiffness: 400, mass: 0.5 });
  const cursorY = useSpring(0, { damping: 40, stiffness: 400, mass: 0.5 });

  useEffect(() => {
    // Only show custom cursor on non-touch devices
    if (window.matchMedia('(pointer: coarse)').matches) return;

    setVisible(true);

    const moveCursor = (_e) => {
      cursorX.set(_e.clientX - 16);
      cursorY.set(_e.clientY - 16);
    };

    const handleMouseOver = (e) => {
      const target = e.target;
      const playEl = target.closest('[data-cursor-play="true"]');
      const clickEl = target.closest('a, button, [data-cursor-click="true"]');

      if (playEl) {
        setHoveredText('PLAY');
      } else if (clickEl) {
        setHoveredText('HOVER');
      } else {
        setHoveredText('');
      }
    };

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseover', handleMouseOver);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!visible) return null;

  return (
    <motion.div
      className={`custom-cursor ${hoveredText ? 'active' : ''} ${hoveredText === 'PLAY' ? 'play-mode' : ''}`}
      style={{
        x: cursorX,
        y: cursorY,
      }}
    >
      <span className="cursor-text">{hoveredText === 'PLAY' ? 'PLAY' : ''}</span>
    </motion.div>
  );
};

export default CustomCursor;
