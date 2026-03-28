import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import VBLogo from '../VBLogo/VBLogo';
import './PWABanner.css';

const PWABanner = () => {
  const [prompt, setPrompt]   = useState(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Don't show if already dismissed this session
    if (sessionStorage.getItem('pwa-dismissed')) return;
    // Don't show if already installed as PWA
    if (window.matchMedia('(display-mode: standalone)').matches) return;
    // Don't show on desktop (only mobile)
    const isMobile = /android|iphone|ipad|ipod/i.test(navigator.userAgent);
    if (!isMobile && !window.location.hostname.includes('localhost')) return;

    let showTimer;

    const handler = (e) => {
      e.preventDefault();
      setPrompt(e);
      // Show after 6s delay
      showTimer = setTimeout(() => setVisible(true), 6000);
    };

    window.addEventListener('beforeinstallprompt', handler);
    window.addEventListener('appinstalled', () => setVisible(false));

    // Fallback: show the informational banner anyway after 8s
    // even if beforeinstallprompt didn't fire (e.g. already prompted before)
    const fallbackTimer = setTimeout(() => {
      if (!sessionStorage.getItem('pwa-dismissed')) {
        setVisible(true);
      }
    }, 8000);

    return () => {
      window.removeEventListener('beforeinstallprompt', handler);
      clearTimeout(showTimer);
      clearTimeout(fallbackTimer);
    };
  }, []);

  const install = async () => {
    if (!prompt) {
      // No native prompt available — just dismiss banner gracefully
      setVisible(false);
      sessionStorage.setItem('pwa-dismissed', '1');
      return;
    }
    prompt.prompt();
    const { outcome } = await prompt.userChoice;
    if (outcome === 'accepted') setVisible(false);
    setPrompt(null);
    sessionStorage.setItem('pwa-dismissed', '1');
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
          transition={{ type: 'spring', stiffness: 280, damping: 24 }}
        >
          <div className="pwa-logo">
            <VBLogo size={38} withBg glowColor="rgba(0,229,255,0.6)" />
          </div>
          <div className="pwa-text">
            <strong>Install Portfolio App</strong>
            <p>Add to your home screen for quick access</p>
          </div>
          <div className="pwa-btns">
            <button className="pwa-install-btn" onClick={install} id="pwa-install-btn">
              {prompt ? 'Install' : 'Add'}
            </button>
            <button className="pwa-dismiss-btn" onClick={dismiss} id="pwa-dismiss-btn" aria-label="Dismiss">✕</button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default PWABanner;
