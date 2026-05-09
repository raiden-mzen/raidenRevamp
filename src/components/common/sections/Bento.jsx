import React from 'react';
import { motion } from 'framer-motion';
import MagicBento from '../MagicBento';
import '../../styles/Bento.css';

const Bento = () => {
  return (
    <motion.section
      id="bento"
      className="bento-section"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
    >
      <motion.div
        className="projects-pre-label"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <div className="pre-line" />
        <span className="pre-text">Speciality</span>
        <div className="pre-line-gold" />
      </motion.div>

      <motion.div
        className="hero-title-container"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1, duration: 0.5 }}
      >
        <div className="fuzzy-name-container">
          <h2 className="projects-heading">
            <span className="projects-bracket">{'['}</span>
            What I Do
            <span className="projects-bracket">{']'}</span>
          </h2>
        </div>
      </motion.div>
      <MagicBento
        textAutoHide={false}
        enableStars={true}
        enableSpotlight={true}
        enableBorderGlow={true}
        enableTilt={true}
        enableMagnetism={true}
        clickEffect={true}
        spotlightRadius={300}
        particleCount={12}
        glowColor="255, 0, 60"
      />
    </motion.section>
  );
};

export default Bento;