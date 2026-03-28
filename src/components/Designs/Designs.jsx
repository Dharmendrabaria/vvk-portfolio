import React, { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { RiZoomInLine, RiCloseLine } from 'react-icons/ri';
import './Designs.css';

const DESIGNS = [
  { id: 1, type: 'Thumbnail', title: 'Viral Youtube Header',    span: 'col-2 row-2', src: 'https://picsum.photos/seed/cinema1/1000/700'  },
  { id: 2, type: 'Poster',    title: 'Minimalist Film Poster',  span: 'col-1 row-2', src: 'https://picsum.photos/seed/film2/600/850'      },
  { id: 3, type: 'Social',    title: 'Brand Identity Concept',  span: 'col-1 row-1', src: 'https://picsum.photos/seed/brand3/600/450'     },
  { id: 4, type: 'Thumbnail', title: 'Tech Review Graphics',    span: 'col-1 row-1', src: 'https://picsum.photos/seed/tech4/600/450'      },
  { id: 5, type: 'Poster',    title: 'Podcast Art Design',      span: 'col-2 row-1', src: 'https://picsum.photos/seed/podcast5/1000/450'  },
  { id: 6, type: 'Social',    title: 'Marketing Ad Banner',     span: 'col-1 row-1', src: 'https://picsum.photos/seed/ads6/600/450'       },
  { id: 7, type: 'Creative',  title: 'Futuristic VFX Board',    span: 'col-1 row-2', src: 'https://picsum.photos/seed/vfx7/600/850'       },
  { id: 8, type: 'Poster',    title: 'Concert Visual Post',     span: 'col-2 row-1', src: 'https://picsum.photos/seed/concert8/1000/450'  },
];

const Designs = () => {
  const [selected, setSelected] = useState(null);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <section id="designs" className="designs section-padded" ref={ref}>
      <div className="container">
        <motion.div 
          className="section-tag"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          // VISUAL ARTS
        </motion.div>
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          Creative <span className="gradient-text">Design</span>
        </motion.h2>

        {/* Bento Grid layout */}
        <div className="designs-bento">
          {DESIGNS.map((item, i) => (
            <motion.div 
              key={item.id} 
              className={`design-card-bento ${item.span}`}
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.1 }}
              onClick={() => setSelected(item)}
              data-cursor-click="true"
            >
              <div className="design-img-wrap">
                <img src={item.src} alt={item.title} className="design-img" loading="lazy" />
                <div className="design-overlay">
                  <div className="design-icon-btn"><RiZoomInLine size={24} /></div>
                  <div className="design-info">
                    <span className="design-type">{item.type}</span>
                    <h3 className="design-title">{item.title}</h3>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div 
            className="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="lightbox-backdrop" onClick={() => setSelected(null)} />
            <motion.div 
              className="lightbox-content"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            >
              <button 
                className="lightbox-close" 
                onClick={() => setSelected(null)}
                data-cursor-click="true"
              >
                <RiCloseLine size={32} />
              </button>
              <img src={selected.src} alt={selected.title} className="lightbox-img" />
              <div className="lightbox-caption">
                <span className="lightbox-type">{selected.type}</span>
                <h2>{selected.title}</h2>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Designs;
