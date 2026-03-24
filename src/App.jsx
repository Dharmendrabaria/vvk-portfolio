import React from 'react';
import { ThemeProvider } from './context/ThemeContext';
import CustomCursor from './components/CustomCursor/CustomCursor';
import CanvasParticles from './components/CanvasParticles/CanvasParticles';
import Home from './pages/Home';
import './styles/global.css';
import './styles/animations.css';

function App() {
  return (
    <ThemeProvider>
      <div className="bg-mesh">
        <div className="mesh-gradient" />
        <div className="hero-noise" />
      </div>
      <CanvasParticles />
      <CustomCursor />
      <Home />
    </ThemeProvider>
  );
}

export default App;
