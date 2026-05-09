import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './styles/LoadingScreen.css';

const ROMAN = [
  { label: 'I',    style: { top: '14%', left: '8%'  } },
  { label: 'VIII', style: { top: '70%', left: '6%'  } },
  { label: 'XII',  style: { top: '22%', right: '7%' } },
  { label: 'XIV',  style: { top: '64%', right: '6%' } },
  { label: 'III',  style: { top: '44%', left: '3%'  } },
];

const cardVariants = {
  initial: { y: '150%', skewY: 10, opacity: 0 },
  animate: {
    y: 0,
    skewY: 0,
    opacity: 1,
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
  },
  exit: {
    y: '-160%',
    skewY: -12,
    opacity: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

const containerVariants = {
  exit: {
    opacity: 0,
    transition: { duration: 0.4, delay: 0.5 },
  },
};

const LoadingScreen = ({ onLoaded }) => {
  const canvasRef = useRef(null);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const resize = () => {
      canvas.width  = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const pts = Array.from({ length: 45 }, () => ({
      x:  Math.random() * canvas.width,
      y:  Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r:  Math.random() * 1.5 + 0.4,
      a:  Math.random() * Math.PI * 2,
    }));

    let raf;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pts.forEach(p => {
        p.x += p.vx; p.y += p.vy; p.a += 0.007;
        if (p.x < 0 || p.x > canvas.width)  p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,0,60,${0.12 + 0.08 * Math.sin(p.a)})`;
        ctx.fill();
      });
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const d = Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y);
          if (d < 90) {
            ctx.beginPath();
            ctx.moveTo(pts[i].x, pts[i].y);
            ctx.lineTo(pts[j].x, pts[j].y);
            ctx.strokeStyle = `rgba(255,0,60,${0.055 * (1 - d / 90)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, []);

  const handleTap = () => {
    if (exiting) return;
    setExiting(true);
    setTimeout(() => onLoaded?.(), 900);
  };

  return (
    <AnimatePresence>
      {!exiting && (
        <motion.div
          key="ls-root"
          className="ls-container"
          variants={containerVariants}
          exit="exit"
        >
          <canvas ref={canvasRef} className="ls-canvas" />
          <div className="ls-bg-stripes" />
          <div className="ls-scanlines" />

          {ROMAN.map(({ label, style }) => (
            <span key={label} className="ls-roman" style={style}>{label}</span>
          ))}

          <motion.div
            className="ls-card-wrap"
            variants={cardVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            onClick={handleTap}
            whileHover={{ scale: 1.04, transition: { duration: 0.2 } }}
            whileTap={{ scale: 0.96, transition: { duration: 0.1 } }}
          >
           

            <div className="ls-card">
              <div className="ls-corner ls-corner-tl" />
              <div className="ls-corner ls-corner-tr" />
              <div className="ls-corner ls-corner-bl" />
              <div className="ls-corner ls-corner-br" />

              <div className="ls-card-inner">
                <div className="ls-glyph">✦</div>
                <p className="ls-title">CLICK</p>
                <p className="ls-title-accent">TO ENTER</p>
                <div className="ls-divider" />
                <p className="ls-arcana">raiden.json</p>
                <p className="ls-cta">— Click to Begin —</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LoadingScreen;