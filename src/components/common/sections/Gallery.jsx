import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import CircularGallery from '../CircularGallery';
import ImageModal from '../ImageModal';
import '../../styles/Gallery.css';

// --- Placeholder Data ---
const logoItems = [
    { image: '/logoimages/httplocalhost5173.webp', text: '' },
    { image: '/logoimages/httplocalhost5173_1.webp', text: '' },
    { image: '/logoimages/httplocalhost5173_2.webp', text: '' },
    { image: '/logoimages/httplocalhost5173_3.webp', text: '' },
    { image: '/logoimages/httplocalhost5173_4.webp', text: '' },
  ];

const artItems = [
  { image: '/commissionsImages/Columbina.webp', text: '' },
  { image: '/commissionsImages/March2.webp', text: '' },
  { image: '/commissionsImages/Mesmerizer.webp', text: '' },
  { image: '/commissionsImages/Sandrone.webp', text: '' },
  { image: '/commissionsImages/dianEvaDrawing.webp', text: '' },
  { image: '/commissionsImages/elysia.webp', text: '' },
  { image: '/commissionsImages/evaDrawing.webp', text: '' },
  { image: '/commissionsImages/hertaDrawing.webp', text: '' },
  { image: '/commissionsImages/jettDrawing.webp', text: '' },
  { image: '/commissionsImages/kanadeDrawing.webp', text: '' },
  { image: '/commissionsImages/marchDrawing.webp', text: '' },
  { image: '/commissionsImages/markDrawing.webp', text: '' },
  { image: '/commissionsImages/ruanMeiDrawing.webp', text: '' },
];

const pubmatItems = [
  { image: '/pubmatImages/LF2.png', text: '' },
  { image: '/pubmatImages/lookingForV.png', text: '' },
  { image: '/pubmatImages/pubmat1.jpg', text: '' },
  { image: '/pubmatImages/pubmat2.jpg', text: '' },
  { image: '/pubmatImages/shirt test.png', text: '' },
  { image: '/pubmatImages/yuh cath.png', text: '' },
];

const categories = {
  logos: logoItems,
  art: artItems,
  pubmats: pubmatItems,
};
// --- End Placeholder Data ---

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState('logos');
  const [galleryItems, setGalleryItems] = useState(categories.logos);
  const [selectedImage, setSelectedImage] = useState(null);

  // Use an effect to smoothly update the gallery items when the category changes
  useEffect(() => {
    // Here you could add a fade out/in effect if desired
    setGalleryItems(categories[activeCategory]);
  }, [activeCategory]);

  const handleImageClick = (imageUrl) => {
    setSelectedImage(imageUrl);
  };

  const handleCloseModal = () => {
    setSelectedImage(null);
  };

  return (
    <section id="gallery" className="gallery-section">
      <motion.div
        className="projects-pre-label"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <div className="pre-line" />
        <span className="pre-text">My Work</span>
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
            Gallery
            <span className="projects-bracket">{']'}</span>
          </h2>
        </div>
      </motion.div>

      <motion.p
        className="gallery-subtitle"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.15, duration: 0.5 }}
      >
        A collection of my creative works. Select a category to see more.
      </motion.p>

      <motion.div
        className="projects-divider"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2, duration: 0.6, ease: 'easeOut' }}
      />

      <motion.div
        className="filter-buttons"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.25, duration: 0.5 }}
      >
        <button
          className={`filter-button cursor-target ${activeCategory === 'logos' ? 'active' : ''}`}
          onClick={() => setActiveCategory('logos')}
        >
          Logos
        </button>
        <button
          className={`filter-button cursor-target ${activeCategory === 'art' ? 'active' : ''}`}
          onClick={() => setActiveCategory('art')}
        >
          Art Commissions
        </button>
        <button
          className={`filter-button cursor-target ${activeCategory === 'pubmats' ? 'active' : ''}`}
          onClick={() => setActiveCategory('pubmats')}
        >
          Pubmats
        </button>
      </motion.div>

      <div className="gallery-container">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <CircularGallery items={galleryItems} onImageClick={handleImageClick} />
          </motion.div>
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {selectedImage && (
          <ImageModal imageUrl={selectedImage} onClose={handleCloseModal} />
        )}
      </AnimatePresence>
    </section>
  );
};

export default Gallery;