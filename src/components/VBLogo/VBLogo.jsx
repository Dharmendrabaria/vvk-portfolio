import React from 'react';
import './VBLogo.css';

const VBLogo = ({ size = 64, className = '', glowColor = 'rgba(0, 245, 255, 0.4)', style = {} }) => {
  return (
    <div 
      className={`vb-logo-wrap ${className}`}
      style={{
        width: size,
        height: size,
        '--logo-glow': glowColor,
        ...style
      }}
    >
      <div className="vb-logo-glow-effect" />
      <img src="/logo.png" alt="Vivek Baraiya Logo" className="vb-logo-img" />
    </div>
  );
};

export default VBLogo;
