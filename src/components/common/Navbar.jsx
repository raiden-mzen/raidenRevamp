import React from 'react';
import { motion } from 'framer-motion';
import '../styles/Navbar.css';

const Navbar = () => {
  return (
    <motion.nav
      className="navbar"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <div className="navbar-container">
        <div className="navbar-logo">
          <a href="/" className="cursor-target">Raiden</a>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;