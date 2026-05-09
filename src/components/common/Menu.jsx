import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import '../styles/Menu.css';

const cardColors = ['#a00000', '#ff0000', '#000']; // Black is the main panel

// Variants for the main container that orchestrates the card animations
const menuContainerVariants = {
  hidden: {
    transition: {
      when: 'afterChildren',
      staggerChildren: 0.08,
      staggerDirection: -1,
    },
  },
  visible: {
    transition: {
      when: 'beforeChildren',
      staggerChildren: 0.08,
    },
  },
};

// Variants for the card layers and the main menu panel
const cardVariants = {
  hidden: {
    x: '100%',
    transition: { type: 'spring', stiffness: 400, damping: 40 },
  },
  visible: {
    x: 0,
    transition: { type: 'spring', stiffness: 400, damping: 40 },
  },
};

// Variants for the content inside the menu (links, socials)
const contentVariants = {
  hidden: {
    transition: { staggerChildren: 0.05, staggerDirection: -1 },
  },
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
};

// Variants for each individual item
const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export const Menu = ({ menuItems, socialItems }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <>
      <motion.button
        className="menu-toggle cursor-target"
        onClick={toggleMenu}
        aria-label="Toggle menu"
        aria-expanded={isOpen}
        animate={isOpen ? 'open' : 'closed'}
      > 
      
        <div className="icon-wrap">
          <motion.span
            className="plus-line plus-line-h"
            variants={{
              closed: { rotate: 0 },
              open: { rotate: 45 },
            }}
          />
          <motion.span
            className="plus-line plus-line-v"
            variants={{
              closed: { rotate: 90 },
              open: { rotate: 45 },
            }}
          />
        </div>
        <span className="menu-toggle-text">{isOpen ? 'Close' : 'Navigation'}</span>
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="menu-container-wrapper" // This is now the container for the right-side panel
            style={{ position: 'fixed', top: 0, right: 0, width: 'min(550px, 90vw)', height: '100%', zIndex: 999 }}
            variants={menuContainerVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
          >
            {/* Render card layers */}
            {cardColors.map((color, i) => (
              <motion.div
                key={i}
                className="menu-overlay" // Use the same class for positioning
                style={{ backgroundColor: color, zIndex: 1000 + i }}
                variants={cardVariants}
              >
                {/* Only render content in the last card (the black one) */}
                {i === cardColors.length - 1 && (
                  <motion.div
                    style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column' }}
                    variants={contentVariants}
                  >
                    <ul className="menu-nav">
                      {menuItems.map((item, index) => (
                        <motion.li key={index} className="menu-item" variants={itemVariants}>
                          <span className="menu-item-number">{(index + 1).toString().padStart(2, '0')}</span>
                          <a href={item.link} className="menu-link cursor-target" onClick={toggleMenu}>
                            {item.label}
                          </a>
                        </motion.li>
                      ))}
                    </ul>
                    <motion.div className="menu-socials" variants={itemVariants}>
                      <h3 className="socials-title">Socials</h3>
                      <ul className="socials-list">
                        {socialItems.map((item, index) => (
                          <li key={index}>
                            <a href={item.link} className="social-link cursor-target" target="_blank" rel="noopener noreferrer">
                              {item.label}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Menu;