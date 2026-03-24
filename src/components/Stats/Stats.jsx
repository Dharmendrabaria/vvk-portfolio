import React, { useRef } from 'react';
import { motion, useInView, useSpring, useTransform } from 'framer-motion';
import { useEffect, useState } from 'react';
import './Stats.css';

const STATS_DATA = [
  { id: 1, value: 50, label: 'Projects Completed', suffix: '+' },
  { id: 2, value: 5,  label: 'Years Experience',   suffix: '+' },
  { id: 3, value: 30, label: 'Clients Served',     suffix: '+' },
  { id: 4, value: 10, label: 'Video Views (M)',    suffix: 'M+' },
];

const Counter = ({ value, inView }) => {
  const [hasAnimated, setHasAnimated] = useState(false);
  const springValue = useSpring(0, {
    stiffness: 50,
    damping: 20,
    mass: 1,
  });

  useEffect(() => {
    if (inView && !hasAnimated) {
      springValue.set(value);
      setHasAnimated(true);
    }
  }, [inView, value, springValue, hasAnimated]);

  const displayValue = useTransform(springValue, (current) => Math.round(current));

  return <motion.span>{displayValue}</motion.span>;
};

const Stats = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <section className="stats-section section-half" ref={ref}>
      <div className="container">
        <div className="stats-grid">
          {STATS_DATA.map((stat, i) => (
            <motion.div 
              key={stat.id}
              className="stat-card"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <div className="stat-value-wrap">
                <span className="stat-value">
                  <Counter value={stat.value} inView={inView} />
                </span>
                <span className="stat-suffix">{stat.suffix}</span>
              </div>
              <p className="stat-label">{stat.label}</p>
              <div className="stat-border" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
