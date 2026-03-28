import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Lenis from 'lenis';
import Preloader from '../components/Preloader/Preloader';
import Navbar from '../components/Navbar/Navbar';
import Hero from '../components/Hero/Hero';
import About from '../components/About/About';
import Stats from '../components/Stats/Stats';
import Services from '../components/Services/Services';
import Portfolio from '../components/Portfolio/Portfolio';
import VideoShowcase from '../components/VideoShowcase/VideoShowcase';
import Designs from '../components/Designs/Designs';
import Experience from '../components/Experience/Experience';
import Skills from '../components/Skills/Skills';
import Testimonials from '../components/Testimonials/Testimonials';
import Contact from '../components/Contact/Contact';
import Footer from '../components/Footer/Footer';
import PWABanner from '../components/PWABanner/PWABanner';
import BottomNav from '../components/BottomNav/BottomNav';

const Home = () => {
  const [loaded, setLoaded] = useState(false);
  const lenisRef = useRef(null);

  useEffect(() => {
    if (!loaded) return;

    // Only enable Lenis on non-touch (desktop) devices
    const isTouch = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
    if (isTouch) return; // Use native scroll on mobile (faster on iOS/Android)

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smooth: true,
      smoothTouch: false,
    });
    lenisRef.current = lenis;

    const raf = (time) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [loaded]);

  return (
    <>
      <AnimatePresence>
        {!loaded && <Preloader onComplete={() => setLoaded(true)} />}
      </AnimatePresence>

      {loaded && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Navbar />
          <main>
            <Hero />
            <About />
            <Stats />
            <Services />
            <Portfolio />
            <VideoShowcase />
            <Designs />
            <Experience />
            <Skills />
            <Testimonials />
            <Contact />
          </main>
          <Footer />
          <BottomNav />
          <PWABanner />
        </motion.div>
      )}
    </>
  );
};

export default Home;
