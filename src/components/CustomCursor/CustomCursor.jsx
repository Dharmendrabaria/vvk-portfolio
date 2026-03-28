import React, { useEffect, useState } from 'react';
import { motion, useSpring } from 'framer-motion';
import './CustomCursor.css';

const CustomCursor = () => {
  const [cursorState, setCursorState] = useState('default'); // 'default' | 'hover' | 'play'
  const [visible, setVisible] = useState(false);

  const cursorX = useSpring(0, { damping: 35, stiffness: 350, mass: 0.4 });
  const cursorY = useSpring(0, { damping: 35, stiffness: 350, mass: 0.4 });

  useEffect(() => {
    // Only show custom cursor on non-touch (pointer: fine) devices
    if (window.matchMedia('(pointer: coarse)').matches) return;

    setVisible(true);

    const moveCursor = (e) => {
      cursorX.set(e.clientX - 16);
      cursorY.set(e.clientY - 16);
    };

    const handleMouseOver = (e) => {
      const target = e.target;
      const playEl  = target.closest('[data-cursor-play="true"]');
      const clickEl = target.closest('a, button, [data-cursor-click="true"]');

      if (playEl)       setCursorState('play');
      else if (clickEl) setCursorState('hover');
      else              setCursorState('default');
    };

    window.addEventListener('mousemove', moveCursor, { passive: true });
    window.addEventListener('mouseover', handleMouseOver, { passive: true });

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseover', handleMouseOver);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!visible) return null;

  const isPlay  = cursorState === 'play';
  const isHover = cursorState === 'hover';

  return (
    <motion.div
      className={`custom-cursor ${isHover || isPlay ? 'active' : ''} ${isPlay ? 'play-mode' : ''}`}
      style={{ x: cursorX, y: cursorY }}
    >
      {isPlay && (
        <span className="cursor-text">
          ▶ PLAY
        </span>
      )}
    </motion.div>
  );
};

export default CustomCursor;
