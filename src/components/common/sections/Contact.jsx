import React from 'react';
import { motion } from 'framer-motion';
import '../../styles/Contact.css';

const Contact = () => {
  return (
    <section id="contact" className="contact-section">

      {/* Scanline overlay */}
      <div className="contact-scanlines" aria-hidden="true" />

      {/* Pre-label */}
      <motion.div
        className="contact-pre-label"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <div className="pre-line" />
        <span className="pre-text">Get in Touch</span>
        <div className="pre-line-gold" />
      </motion.div>

      {/* Heading */}
      <motion.div
        className="contact-heading-block"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1, duration: 0.5 }}
      >
        <h2 className="projects-heading">
          <span className="projects-bracket">{'['}</span>
          Contact
          <span className="projects-bracket">{']'}</span>
        </h2>
      </motion.div>

      {/* Divider */}
      <motion.div
        className="contact-divider"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2, duration: 0.6, ease: 'easeOut' }}
      />

      {/* Grid */}
      <div className="contact-content-grid">

        {/* Left — text */}
        <motion.div
          className="contact-text"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <p>
            I'm always open to discussing new projects, creative ideas, or
            opportunities to be part of your visions. If you have a project
            in mind, a question, or just want to say hi — feel free to reach out.
          </p>
          <p>Let's create something amazing together.</p>
        </motion.div>

        {/* Right — form */}
        <motion.form
          className="contact-form"
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="Your name"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="your@email.com"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              rows="5"
              placeholder="What's on your mind?"
              required
            />
          </div>

          <button type="submit" className="submit-button cursor-target">
            <span>Send Message</span>
            <span className="btn-arrow">→</span>
          </button>
        </motion.form>

      </div>
    </section>
  );
};

export default Contact;