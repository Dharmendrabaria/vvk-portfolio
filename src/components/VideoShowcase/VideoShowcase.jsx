import React, { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { RiPlayFill, RiArrowRightSLine, RiArrowLeftSLine } from 'react-icons/ri';
import './VideoShowcase.css';

const VIDEOS = [
  { id: 1, title: 'Cinematic Wedding Film', category: 'Wedding', thumb: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800&q=80' },
  { id: 2, title: 'Luxury Car Commercial', category: 'Brand', thumb: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=800&q=80' },
  { id: 3, title: 'Music Video Production', category: 'Music', thumb: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&q=80' },
  { id: 4, title: 'Travel Documentary', category: 'Documentary', thumb: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800&q=80' },
  { id: 5, title: 'Nike Sport Promo', category: 'Commercial', thumb: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80' },
];

const VideoShowcase = () => {
  const scrollRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollLeft = () => {
    scrollRef.current?.scrollBy({ left: -420, behavior: 'smooth' });
  };

  const scrollRight = () => {
    scrollRef.current?.scrollBy({ left: 420, behavior: 'smooth' });
  };

  // Track active dot based on scroll position
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const onScroll = () => {
      const itemWidth = el.scrollWidth / VIDEOS.length;
      const idx = Math.round(el.scrollLeft / itemWidth);
      setActiveIndex(Math.min(idx, VIDEOS.length - 1));
    };
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => el.removeEventListener('scroll', onScroll);
  }, []);

  const goTo = (i) => {
    const el = scrollRef.current;
    if (!el) return;
    const itemWidth = el.scrollWidth / VIDEOS.length;
    el.scrollTo({ left: itemWidth * i, behavior: 'smooth' });
    setActiveIndex(i);
  };

  return (
    <section id="video-showcase" className="video-showcase section-padded">
      <div className="container">
        <div className="showcase-header">
          <div>
            <div className="section-tag">// SHOWREEL</div>
            <h2 className="section-title">Video <span className="gradient-text">Showcase</span></h2>
          </div>
          <div className="showcase-nav">
            <button onClick={scrollLeft} className="nav-btn" aria-label="Scroll left"><RiArrowLeftSLine size={24} /></button>
            <button onClick={scrollRight} className="nav-btn" aria-label="Scroll right"><RiArrowRightSLine size={24} /></button>
          </div>
        </div>
      </div>

      <div className="showcase-slider-wrap">
        <div className="showcase-slider" ref={scrollRef}>
          {VIDEOS.map((video) => (
            <motion.div
              key={video.id}
              className="video-item"
              whileHover={{ y: -10 }}
              transition={{ duration: 0.3 }}
              data-cursor-play="true"
            >
              <div className="video-thumb-wrap">
                <img src={video.thumb} alt={video.title} className="video-thumb" />
                <div className="video-play-btn">
                  <RiPlayFill size={36} />
                </div>
                <div className="video-overlay">
                  <span className="video-cat">{video.category}</span>
                  <h3 className="video-name">{video.title}</h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Scroll indicator dots */}
      <div className="showcase-dots">
        {VIDEOS.map((_, i) => (
          <button
            key={i}
            className={`showcase-dot ${i === activeIndex ? 'showcase-dot--active' : ''}`}
            onClick={() => goTo(i)}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default VideoShowcase;
