import React, { useRef, useEffect } from 'react';
import { useTheme } from '../../context/ThemeContext';
import './CanvasParticles.css';

const CanvasParticles = () => {
  const canvasRef = useRef(null);
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Detect mobile — reduced particles on small screens, skip on very small
    const isMobile = window.innerWidth <= 768;
    const isSmall  = window.innerWidth <= 380;
    if (isSmall) return; // No particles on very small phones

    const ctx = canvas.getContext('2d', { alpha: true });
    let animationFrameId;
    let lastTime = 0;
    const FPS_CAP = isMobile ? 30 : 60;
    const FRAME_INTERVAL = 1000 / FPS_CAP;

    const setCanvasSize = () => {
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', setCanvasSize, { passive: true });
    setCanvasSize();

    // Mouse / touch tracking — disabled on touch devices to save CPU
    const mouse = { x: null, y: null, radius: isMobile ? 0 : 250 };
    const handleMouseMove = (e) => { mouse.x = e.clientX; mouse.y = e.clientY; };
    const handleMouseLeave = () => { mouse.x = null; mouse.y = null; };
    if (!isMobile) {
      window.addEventListener('mousemove', handleMouseMove, { passive: true });
      window.addEventListener('mouseout',  handleMouseLeave, { passive: true });
    }

    const shadowColor = theme === 'dark' ? '#00F5FF' : '#3b82f6';
    const fillColor   = theme === 'dark' ? 'rgba(0,245,255,0.18)' : 'rgba(59,130,246,0.15)';

    class Particle {
      constructor(x, y, dx, dy, radius, density) {
        this.x = x; this.y = y;
        this.baseX = x; this.baseY = y;
        this.dx = dx; this.dy = dy;
        this.radius = radius;
        this.density = density;
      }
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2, false);
        ctx.fillStyle = fillColor;
        ctx.shadowBlur  = isMobile ? 0 : 12;
        ctx.shadowColor = shadowColor;
        ctx.fill();
      }
      update() {
        this.baseX += this.dx;
        this.baseY += this.dy;
        if (this.baseX > canvas.width  || this.baseX < 0) this.dx = -this.dx;
        if (this.baseY > canvas.height || this.baseY < 0) this.dy = -this.dy;

        if (mouse.x !== null && mouse.radius > 0) {
          const dX   = mouse.x - this.x;
          const dY   = mouse.y - this.y;
          const dist = Math.sqrt(dX * dX + dY * dY);
          if (dist < mouse.radius) {
            // increased force multiplier for better mouse interaction
            const force = (mouse.radius - dist) / mouse.radius;
            this.x -= (dX / dist) * force * this.density * 1.5;
            this.y -= (dY / dist) * force * this.density * 1.5;
          } else {
            if (this.x !== this.baseX) this.x -= (this.x - this.baseX) / 10;
            if (this.y !== this.baseY) this.y -= (this.y - this.baseY) / 10;
          }
        } else {
          if (this.x !== this.baseX) this.x -= (this.x - this.baseX) / 10;
          if (this.y !== this.baseY) this.y -= (this.y - this.baseY) / 10;
        }
        this.draw();
      }
    }

    let particlesArray = [];
    const init = () => {
      particlesArray = [];
      // Desktop: 180 particles | Mobile/tablet: 70 for good visual density without lag
      const count = isMobile ? 70 : 180;
      for (let i = 0; i < count; i++) {
        const radius  = Math.random() * 1.8 + 0.5;
        const x       = Math.random() * (canvas.width  - radius * 2) + radius;
        const y       = Math.random() * (canvas.height - radius * 2) + radius;
        const dx      = (Math.random() - 0.5) * (isMobile ? 0.5 : 0.9);
        const dy      = (Math.random() - 0.5) * (isMobile ? 0.5 : 0.9);
        const density = (Math.random() * 18) + 4;
        particlesArray.push(new Particle(x, y, dx, dy, radius, density));
      }
    };

    const animate = (timestamp) => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsed = timestamp - lastTime;
      if (elapsed < FRAME_INTERVAL) return;
      lastTime = timestamp - (elapsed % FRAME_INTERVAL);

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.shadowBlur  = 0;
      ctx.shadowColor = 'transparent';
      for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
      }
    };

    init();
    animationFrameId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('resize', setCanvasSize);
      if (!isMobile) {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseout',  handleMouseLeave);
      }
      cancelAnimationFrame(animationFrameId);
    };
  }, [theme]);

  return <canvas ref={canvasRef} className="hero-particles" />;
};

export default CanvasParticles;
