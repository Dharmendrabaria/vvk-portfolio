import React, { useState, useEffect } from 'react';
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
