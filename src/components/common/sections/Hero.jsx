import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import FuzzyText from '../FuzzyText';
import '../../styles/Hero.css';

const ROLES = ['Frontend Developer', 'UI/UX Enthusiast', 'Digital Artist', 'Creative Coder'];

const Hero = () => {
  const [isHovering, setIsHovering] = useState(false);
  const [roleIdx, setRoleIdx]       = useState(0);
  const [showRole, setShowRole]     = useState(true);

  useEffect(() => {
    const cycle = setInterval(() => {
      setShowRole(false);
      setTimeout(() => {
        setRoleIdx(i => (i + 1) % ROLES.length);
        setShowRole(true);
      }, 350);
    }, 2800);
    return () => clearInterval(cycle);
  }, []);

  return (
    <motion.section
      id="home"
      className="hero-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* Scanline overlay */}
      <div className="hero-scanlines" aria-hidden="true" />

      <div className="hero-content">

        {/* Pre-label */}
        <motion.div
          className="hero-pre-label"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
        >
          <div className="pre-line" />
          <span className="pre-text">Portfolio</span>
          <div className="pre-line-gold" />
        </motion.div>

        {/* Name block */}
        <div className="hero-title-container">
          <motion.span
            className="hero-title-static"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            My name is
          </motion.span>

          <div className="hero-name-wrapper">
            <motion.div
              className="fuzzy-name-container cursor-target"
              onMouseEnter={() => setIsHovering(true)}
              onMouseLeave={() => setIsHovering(false)}
              initial={{ opacity: 0, scale: 1.1, skewX: -6 }}
              animate={{ opacity: 1, scale: 1, skewX: 0 }}
              transition={{ delay: 0.45, duration: 0.4, ease: [0.2, 0, 0, 1] }}
            >
              <FuzzyText
                color={isHovering ? '#ff0000' : '#ffffff'}
                baseIntensity={0.18}
                hoverIntensity={0.45}
                enableHover
                fontSize="clamp(3.5rem, 10vw, 7rem)"
                fontWeight={900}
                fontFamily="'Black Han Sans', sans-serif"
                transitionDuration={120}
              >
                {isHovering ? 'Joey' : 'Raiden'}
              </FuzzyText>
            </motion.div>
          </div>
        </div>

        {/* Animated role ticker */}
        <motion.div
          className="hero-role-row"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75, duration: 0.5 }}
        >
          <span className="hero-role-bracket">{'['}</span>
          <AnimatePresence mode="wait">
            {showRole && (
              <motion.span
                key={roleIdx}
                className="hero-role-text"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.3 }}
              >
                {ROLES[roleIdx]}
              </motion.span>
            )}
          </AnimatePresence>
          <span className="hero-role-bracket">{']'}</span>
        </motion.div>

        {/* CTA row */}
        <motion.div
          className="hero-cta-row"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0, duration: 0.5 }}
        >
          <a href="#gallery" className="cta-btn-primary cursor-target">
            <span>View Work</span>
            <span className="btn-arrow">→</span>
          </a>
          <a href="#contact" className="cta-btn-outline cursor-target">Contact Me</a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="hero-scroll-indicator"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.6 }}
        >
          <div className="scroll-line" />
          <span className="scroll-label">scroll</span>
        </motion.div>

      </div>
    </motion.section>
  );
};

export default Hero;