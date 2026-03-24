import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import VBLogo from '../VBLogo/VBLogo';
import './PWABanner.css';

const PWABanner = () => {
  const [prompt, setPrompt]   = useState(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handler = e => {
      e.preventDefault();
      setPrompt(e);
      // Show after 5s delay
      setTimeout(() => setVisible(true), 5000);
    };
    window.addEventListener('beforeinstallprompt', handler);
    window.addEventListener('appinstalled', () => setVisible(false));
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const install = async () => {
    if (!prompt) return;
    prompt.prompt();
    const { outcome } = await prompt.userChoice;
    if (outcome === 'accepted') setVisible(false);
    setPrompt(null);
  };

  const dismiss = () => {
    setVisible(false);
    sessionStorage.setItem('pwa-dismissed', '1');
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="pwa-banner"
          role="complementary"
          aria-label="Install Portfolio App"
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 260, damping: 22 }}
        >
          <div className="pwa-logo">
            <VBLogo size={40} withBg glowColor="rgba(0,229,255,0.6)" />
          </div>
          <div className="pwa-text">
            <strong>Install Portfolio App</strong>
            <p>Add Vivek's portfolio to your home screen</p>
          </div>
          <div className="pwa-btns">
            <button className="pwa-install-btn" onClick={install} id="pwa-install-btn">Install</button>
            <button className="pwa-dismiss-btn" onClick={dismiss} id="pwa-dismiss-btn" aria-label="Dismiss">✕</button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default PWABanner;
