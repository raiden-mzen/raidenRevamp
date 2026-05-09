import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import ParticleCard from '../ParticleCard';
import '../../styles/About.css';

const About = () => {
  const cardsRef = useRef(null);

  useEffect(() => {
    const spotlightRadius = 300;
    const proximity = spotlightRadius * 0.5;
    const fadeDistance = spotlightRadius * 0.75;

    const updateCardGlowProperties = (card, mouseX, mouseY, glow, radius) => {
      const rect = card.getBoundingClientRect();
      const relativeX = ((mouseX - rect.left) / rect.width) * 100;
      const relativeY = ((mouseY - rect.top) / rect.height) * 100;

      card.style.setProperty('--glow-x', `${relativeX}%`);
      card.style.setProperty('--glow-y', `${relativeY}%`);
      card.style.setProperty('--glow-intensity', glow.toString());
      card.style.setProperty('--glow-radius', `${radius}px`);
    };

    const handleMouseMove = e => {
      if (!cardsRef.current) return;
      const { clientX, clientY } = e;
      const cards = Array.from(cardsRef.current.children);

      cards.forEach(card => {
        const rect = card.getBoundingClientRect();
        const cardCenterX = rect.left + rect.width / 2;
        const cardCenterY = rect.top + rect.height / 2;
        const distance = Math.sqrt(
          Math.pow(clientX - cardCenterX, 2) + Math.pow(clientY - cardCenterY, 2)
        );

        let glow = 0;
        if (distance < proximity) {
          glow = 1;
        } else if (distance < fadeDistance) {
          glow = 1 - (distance - proximity) / (fadeDistance - proximity);
        }

        card.style.opacity = (0.4 + glow * 0.6).toString();
        updateCardGlowProperties(card, clientX, clientY, glow, spotlightRadius);
      });
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <motion.section
      id="about"
      className="hero-container"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      <div className="hero-scanlines" aria-hidden="true" />

      <div className="hero-content">
        <motion.div
          className="projects-pre-label"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="pre-line" />
          <span className="pre-text">Introduction</span>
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
              About Me
              <span className="projects-bracket">{']'}</span>
            </h2>
          </div>
        </motion.div>

        <div className="about-content-grid">
          <motion.p
            className="about-subtitle"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            viewport={{ once: true }}
          >
            I'm a designer who lives at the intersection of aesthetics and function — building things that feel as good as they look.
            <br />
            <br />
            <br />
            I care about the details: the right typeface, the precise rhythm of a layout, the micro-interaction that makes someone smile.
          </motion.p>

          <motion.div
            ref={cardsRef}
            className="about-stats-cards"
            style={{ '--glow-color': '255, 0, 0' }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.5 }}
            viewport={{ once: true }}
          >
            <ParticleCard
              className="stat-card cursor-target"
              enableTilt={true}
              enableMagnetism={true}
              glowColor="255, 0, 0"
            >
              <span className="stat-number">2+</span>
              <span className="stat-label">Years in Designing</span>
            </ParticleCard>
            <ParticleCard
              className="stat-card cursor-target"
              enableTilt={true}
              enableMagnetism={true}
              glowColor="255, 0, 0"
            >
              <span className="stat-number">50+</span>
              <span className="stat-label">Commissions Completed</span>
            </ParticleCard>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default About;