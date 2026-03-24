import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { RiDoubleQuotesR } from 'react-icons/ri';
import './Testimonials.css';

const TESTIMONIALS = [
  {
    id: 1,
    name: 'Rahul Sharma',
    role: 'Director, Urban Gujarat News',
    text: 'Vivek is an exceptional talent. His ability to turn standard news footage into cinematic stories is what sets our channel apart. Extremely professional and creative.',
  },
  {
    id: 2,
    name: 'Priyanka Patel',
    role: 'Wedding Photographer',
    text: 'I\'ve worked with many editors, but Vivek\'s eye for color and rhythm is unique. He understands the emotion behind the footage and executes it perfectly.',
  },
  {
    id: 3,
    name: 'Amit Mistry',
    role: 'Marketing Head, BrandStudio',
    text: 'Fast, reliable, and incredibly creative. The brand commercial Vivek edited for us saw amazing engagement. He knows exactly how to grab the viewer\'s attention.',
  },
];

const Testimonials = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="testimonials" className="testimonials section-padded" ref={ref}>
      <div className="container">
        <motion.div 
          className="section-tag"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          // FEEDBACK
        </motion.div>
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          Client <span className="gradient-text">Testimonials</span>
        </motion.h2>

        <div className="testimonials-grid">
          {TESTIMONIALS.map((t, i) => (
            <motion.div 
              key={t.id} 
              className="testimonial-card"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + i * 0.1 }}
            >
              <RiDoubleQuotesR className="quote-icon" />
              <p className="testimonial-text">"{t.text}"</p>
              <div className="testimonial-author">
                <div className="author-info">
                  <h4 className="author-name">{t.name}</h4>
                  <p className="author-role">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
