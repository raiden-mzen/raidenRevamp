import { useRef, useEffect, useCallback } from 'react';
import { gsap } from 'gsap';
import '../styles/MagicBento.css';

const DEFAULT_PARTICLE_COUNT = 12;
const DEFAULT_GLOW_COLOR = '132, 0, 255';

const createParticleElement = (x, y, color = DEFAULT_GLOW_COLOR) => {
  const el = document.createElement('div');
  el.className = 'particle';
  el.style.cssText = `
    position: absolute;
    width: 4px;
    height: 4px;
    border-radius: 50%;
    background: rgba(${color}, 1);
    box-shadow: 0 0 6px rgba(${color}, 0.6);
    pointer-events: none;
    z-index: 100;
    left: ${x}px;
    top: ${y}px;
  `;
  return el;
};

const ParticleCard = ({
  children,
  className = '',
  disableAnimations = false,
  style,
  particleCount = DEFAULT_PARTICLE_COUNT,
  glowColor = DEFAULT_GLOW_COLOR,
  enableTilt = true,
  clickEffect = false,
  enableMagnetism = false,
  ...rest
}) => {
  const cardRef = useRef(null);
  const particlesRef = useRef([]);
  const timeoutsRef = useRef([]);
  const isHoveredRef = useRef(false);
  const memoizedParticles = useRef([]);
  const particlesInitialized = useRef(false);
  const magnetismAnimationRef = useRef(null);

  const initializeParticles = useCallback(() => {
    if (particlesInitialized.current || !cardRef.current) return;

    const { width, height } = cardRef.current.getBoundingClientRect();
    memoizedParticles.current = Array.from({ length: particleCount }, () =>
      createParticleElement(Math.random() * width, Math.random() * height, glowColor)
    );
    particlesInitialized.current = true;
  }, [particleCount, glowColor]);

  const clearAllParticles = useCallback(() => {
    timeoutsRef.current.forEach(clearTimeout);
    timeoutsRef.current = [];
    magnetismAnimationRef.current?.kill();

    particlesRef.current.forEach(particle => {
      gsap.to(particle, {
        scale: 0,
        opacity: 0,
        duration: 0.3,
        ease: 'back.in(1.7)',
        onComplete: () => {
          particle.parentNode?.removeChild(particle);
        }
      });
    });
    particlesRef.current = [];
  }, []);

  const animateParticles = useCallback(() => {
    if (!cardRef.current || !isHoveredRef.current) return;

    if (!particlesInitialized.current) {
      initializeParticles();
    }

    memoizedParticles.current.forEach((particle, index) => {
      const timeoutId = setTimeout(() => {
        if (!isHoveredRef.current || !cardRef.current) return;

        const clone = particle.cloneNode(true);
        cardRef.current.appendChild(clone);
        particlesRef.current.push(clone);

        gsap.fromTo(clone, { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.3, ease: 'back.out(1.7)' });

        gsap.to(clone, {
          x: (Math.random() - 0.5) * 100,
          y: (Math.random() - 0.5) * 100,
          opacity: 0,
          scale: 0,
          duration: Math.random() * 1.5 + 0.5,
          ease: 'power2.out',
          onComplete: () => {
            clone.parentNode?.removeChild(clone);
            const index = particlesRef.current.indexOf(clone);
            if (index > -1) {
              particlesRef.current.splice(index, 1);
            }
          }
        });
      }, index * 50);
      timeoutsRef.current.push(timeoutId);
    });
  }, [initializeParticles]);

  const handleMouseEnter = useCallback(() => {
    isHoveredRef.current = true;
    if (disableAnimations) return;
    animateParticles();
  }, [disableAnimations, animateParticles]);

  const handleMouseLeave = useCallback(() => {
    isHoveredRef.current = false;
    if (disableAnimations) return;
    clearAllParticles();
    if (enableTilt) {
      gsap.to(cardRef.current, {
        rotationX: 0,
        rotationY: 0,
        duration: 1,
        ease: 'elastic.out(1, 0.3)'
      });
    }
  }, [disableAnimations, clearAllParticles, enableTilt]);

  const handleMouseMove = useCallback(e => {
    if (disableAnimations || !enableTilt || !cardRef.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = cardRef.current.getBoundingClientRect();
    const x = (clientX - left - width / 2) / (width / 2);
    const y = (clientY - top - height / 2) / (height / 2);
    gsap.to(cardRef.current, {
      rotationX: -y * 5,
      rotationY: x * 5,
      duration: 0.5,
      ease: 'power2.out'
    });
  }, [disableAnimations, enableTilt]);

  const handleClick = useCallback(e => {
    if (disableAnimations || !clickEffect || !cardRef.current) return;
    const { clientX, clientY } = e;
    const { left, top } = cardRef.current.getBoundingClientRect();
    const ripple = document.createElement('div');
    ripple.className = 'ripple';
    ripple.style.left = `${clientX - left}px`;
    ripple.style.top = `${clientY - top}px`;
    cardRef.current.appendChild(ripple);
    setTimeout(() => ripple.remove(), 1000);
  }, [disableAnimations, clickEffect]);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const handleMagnetism = e => {
      if (disableAnimations || !enableMagnetism) return;
      const { clientX, clientY } = e;
      const { left, top, width, height } = card.getBoundingClientRect();
      const centerX = left + width / 2;
      const centerY = top + height / 2;
      const dx = clientX - centerX;
      const dy = clientY - centerY;
      const distance = Math.sqrt(dx * dx + dy * dy);
      const force = 1 - distance / (width * 1.5);

      if (distance < width * 1.5) {
        magnetismAnimationRef.current = gsap.to(card, {
          x: dx * force * 0.1,
          y: dy * force * 0.1,
          duration: 0.5,
          ease: 'power2.out'
        });
      } else {
        gsap.to(card, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.3)' });
      }
    };

    card.addEventListener('mouseenter', handleMouseEnter);
    card.addEventListener('mouseleave', handleMouseLeave);
    card.addEventListener('mousemove', handleMouseMove);
    card.addEventListener('click', handleClick);
    if (enableMagnetism) {
      window.addEventListener('mousemove', handleMagnetism);
    }

    return () => {
      card.removeEventListener('mouseenter', handleMouseEnter);
      card.removeEventListener('mouseleave', handleMouseLeave);
      card.removeEventListener('mousemove', handleMouseMove);
      card.removeEventListener('click', handleClick);
      if (enableMagnetism) {
        window.removeEventListener('mousemove', handleMagnetism);
      }
      clearAllParticles();
    };
  }, [
    disableAnimations,
    handleMouseEnter,
    handleMouseLeave,
    handleMouseMove,
    handleClick,
    clearAllParticles,
    enableMagnetism
  ]);

  return (
    <div ref={cardRef} className={`particle-card ${className}`} style={style} {...rest}>
      {children}
    </div>
  );
};

export default ParticleCard;