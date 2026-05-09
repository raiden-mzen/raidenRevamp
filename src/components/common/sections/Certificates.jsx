import React from 'react';
import { motion } from 'framer-motion';
import CardSwap, { Card } from '../CardSwap';
import '../../styles/Certificates.css';

const certificates = [
  {
    img: '/certificates/certificateTour.webp',
    title: 'Certificate of Tour',
  },
  {
    img: '/certificates/codeChumCertificate.webp',
    title: 'CodeChum Certificate',
  },
  {
    img: '/certificates/googleCertificate.webp',
    title: 'Google Certificate',
  },
];

const Certificates = () => {
  return (
    <section id="certificates" className="certificates-section">
      <motion.div
        className="projects-pre-label"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <div className="pre-line" />
        <span className="pre-text">My Achievements</span>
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
            Certificates
            <span className="projects-bracket">{']'}</span>
          </h2>
        </div>
      </motion.div>

      <div className="certificates-content-grid">
        <motion.p
          className="certificates-subtitle"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          viewport={{ once: true }}
        >
          I'm a firm believer in lifelong learning. Here are some of the certifications I've earned to sharpen my skills and broaden my knowledge.<br>
          </br>    <br></br>      My journey in the world of technology is fueled by a deep-seated belief in lifelong learning. I am constantly seeking out new opportunities to expand my knowledge and refine my skills, ensuring that I stay at the forefront of this ever-evolving industry.
        </motion.p>

        <div style={{ height: '600px', position: 'relative', paddingTop: '10.5rem' }}>
          <CardSwap verticalDistance={100}>
            {certificates.map((cert, index) => (
              <Card key={index}>
                <img src={cert.img} alt={cert.title} className="certificate-image" />
              </Card>
            ))}
          </CardSwap>
        </div>
      </div>
    </section>
  );
};

export default Certificates;