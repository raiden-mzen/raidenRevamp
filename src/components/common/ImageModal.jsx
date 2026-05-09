import React from 'react';
import { motion } from 'framer-motion';
import '../styles/ImageModal.css';

const ImageModal = ({ imageUrl, onClose }) => {
  if (!imageUrl) return null;

  // Handle clicks on the backdrop to close the modal
  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <motion.div
      className="image-modal-backdrop"
      onClick={handleBackdropClick}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="image-modal-content"
        initial={{ scale: 0.7, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.7, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      >
        <img src={imageUrl} alt="Enlarged view" className="image-modal-image" />
      </motion.div>
      <motion.button
        className="image-modal-close"
        onClick={onClose}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        &times;
      </motion.button>
    </motion.div>
  );
};

export default ImageModal;