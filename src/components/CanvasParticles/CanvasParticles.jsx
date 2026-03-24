import React, { useRef, useEffect } from 'react';
import { useTheme } from '../../context/ThemeContext';
import './CanvasParticles.css';

const CanvasParticles = () => {
  const canvasRef = useRef(null);
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    const setCanvasSize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', setCanvasSize);
    setCanvasSize();

    // Mouse Tracking
    const mouse = { x: null, y: null, radius: 200 };

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    const handleMouseLeave = () => {
      mouse.x = null;
      mouse.y = null;
    };
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseout', handleMouseLeave);

    // Theme aware colours — very dim and performance friendly
    const shadowColor = theme === 'dark' ? '#00F5FF' : '#3b82f6';
    const fillColor   = theme === 'dark' ? 'rgba(0, 245, 255, 0.15)' : 'rgba(59, 130, 246, 0.15)';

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
        ctx.shadowBlur = 10; // Lower blur for better performance
        ctx.shadowColor = shadowColor;
        ctx.fill();
        ctx.closePath();
      }

      update() {
        this.baseX += this.dx;
        this.baseY += this.dy;
        if (this.baseX > canvas.width  || this.baseX < 0) this.dx = -this.dx;
        if (this.baseY > canvas.height || this.baseY < 0) this.dy = -this.dy;

        const distX = mouse.x - this.x;
        const distY = mouse.y - this.y;
        const dist  = Math.sqrt(distX * distX + distY * distY);

        if (mouse.x !== null && dist < mouse.radius) {
          const forceX = distX / dist;
          const forceY = distY / dist;
          const force  = (mouse.radius - dist) / mouse.radius;
          this.x -= forceX * force * this.density;
          this.y -= forceY * force * this.density;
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
      const count = 160; // Performance friendly count
      for (let i = 0; i < count; i++) {
        const radius  = Math.random() * 2.5 + 0.8;
        const x       = Math.random() * (canvas.width  - radius * 2) + radius;
        const y       = Math.random() * (canvas.height - radius * 2) + radius;
        const dx      = (Math.random() - 0.5) * 1.2;
        const dy      = (Math.random() - 0.5) * 1.2;
        const density = (Math.random() * 28) + 4;
        particlesArray.push(new Particle(x, y, dx, dy, radius, density));
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      // Reset shadow so it only applies during actual draw calls
      ctx.shadowBlur  = 0;
      ctx.shadowColor = 'transparent';
      for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
      }
      animationFrameId = requestAnimationFrame(animate);
    };

    init();
    animate();

    return () => {
      window.removeEventListener('resize', setCanvasSize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseout', handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, [theme]);

  return <canvas ref={canvasRef} className="hero-particles" />;
};

export default CanvasParticles;
