import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Lenis from 'lenis';
import Preloader from '../components/Preloader/Preloader';
import Navbar from '../components/Navbar/Navbar';
import Hero from '../components/Hero/Hero';
import About from '../components/About/About';
import Stats from '../components/Stats/Stats';
import Services from '../components/Services/Services';
import Marquee from '../components/Marquee/Marquee';
import Portfolio from '../components/Portfolio/Portfolio';
import ColorGradeSlider from '../components/ColorGradeSlider/ColorGradeSlider';
import VideoShowcase from '../components/VideoShowcase/VideoShowcase';
import Designs from '../components/Designs/Designs';
import Experience from '../components/Experience/Experience';
import Skills from '../components/Skills/Skills';
import Testimonials from '../components/Testimonials/Testimonials';
import Contact from '../components/Contact/Contact';
import Footer from '../components/Footer/Footer';
import PWABanner from '../components/PWABanner/PWABanner';
import BottomNav from '../components/BottomNav/BottomNav';
import ScrollToTop from '../components/ScrollToTop/ScrollToTop';

const Home = () => {
  const [loaded, setLoaded] = useState(false);
  const lenisRef = useRef(null);

  useEffect(() => {
    if (!loaded) return;

    const isTouch = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
    if (isTouch) return;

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
          {/* Hidden SVG defs for ScrollToTop progress ring gradient */}
          <svg width="0" height="0" style={{ position: 'absolute' }}>
            <defs>
              <linearGradient id="sttGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%"   stopColor="#00F5FF" />
                <stop offset="100%" stopColor="#7D6CFF" />
              </linearGradient>
            </defs>
          </svg>

          <Navbar />
          <main>
            <Hero />
            <About />
            <Stats />
            <Portfolio />
            <ColorGradeSlider />
            <VideoShowcase />
            <Designs />
            <Marquee speed={35} />
            <Services />
            <Experience />
            <Marquee reversed speed={45} />
            <Skills />
            <Testimonials />
            <Contact />
          </main>
          <Footer />
          <BottomNav />
          <PWABanner />
          <ScrollToTop />
        </motion.div>
      )}
    </>
  );
};

export default Home;
