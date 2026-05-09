import { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import ParticleCard from './ParticleCard';
import '../styles/MagicBento.css';

const DEFAULT_SPOTLIGHT_RADIUS = 300;
const DEFAULT_GLOW_COLOR = '132, 0, 255';
const MOBILE_BREAKPOINT = 768;


const cardData = [
  {
    color: '#120F17',
    title: 'Brand Identity',
    description: 'Crafting memorable logos and visual systems.',
    label: 'Branding'
  },
  {
    color: '#120F17',
    title: 'Digital Art',
    description: 'Illustrations and character designs.',
    label: 'Creative'
  },
  {
    color: '#120F17',
    title: 'UI/UX Design',
    description: 'Crafting intuitive user experiences.',
    label: 'Design'
  },
  {
    color: '#120F17',
    title: 'Web Development',
    description: 'Building interactive websites.',
    label: 'Code'
  },
  {
    color: '#120F17',
    title: 'Publications',
    description: 'Layouts for magazines and posters.',
    label: 'Pubmats'
  },
  {
    color: '#120F1T',
    title: 'Commissions',
    description: 'Open for custom creative work.',
    label: 'Contact'
  }
];

const calculateSpotlightValues = radius => ({
  proximity: radius * 0.5,
  fadeDistance: radius * 0.75
});

const updateCardGlowProperties = (card, mouseX, mouseY, glow, radius) => {
  const rect = card.getBoundingClientRect();
  const relativeX = ((mouseX - rect.left) / rect.width) * 100;
  const relativeY = ((mouseY - rect.top) / rect.height) * 100;

  card.style.setProperty('--glow-x', `${relativeX}%`);
  card.style.setProperty('--glow-y', `${relativeY}%`);
  card.style.setProperty('--glow-intensity', glow.toString());
  card.style.setProperty('--glow-radius', `${radius}px`);
};

const MagicBento = ({
  textAutoHide = true,
  enableStars = true,
  enableSpotlight = true,
  enableBorderGlow = true,
  disableAnimations: forceDisableAnimations = false,
  spotlightRadius = DEFAULT_SPOTLIGHT_RADIUS,
  particleCount = 12,
  enableTilt = false,
  glowColor = DEFAULT_GLOW_COLOR,
  clickEffect = true,
  enableMagnetism = true
}) => {
  const gridRef = useRef(null);
  const [disableAnimations, setDisableAnimations] = useState(forceDisableAnimations);

  useEffect(() => {
    const checkMobile = () => {
      if (window.innerWidth < MOBILE_BREAKPOINT) {
        setDisableAnimations(true);
      } else {
        setDisableAnimations(forceDisableAnimations);
      }
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, [forceDisableAnimations]);

  useEffect(() => {
    if (disableAnimations || !gridRef.current) return;

    const { proximity, fadeDistance } = calculateSpotlightValues(spotlightRadius);

    const handleMouseMove = e => {
      const { clientX, clientY } = e;
      const cards = Array.from(gridRef.current.children);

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

        if (enableSpotlight) {
          card.style.opacity = (0.4 + glow * 0.6).toString();
        }
        if (enableBorderGlow) {
          updateCardGlowProperties(card, clientX, clientY, glow, spotlightRadius);
        }
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [disableAnimations, enableSpotlight, enableBorderGlow, spotlightRadius]);

  return (
    <div
      ref={gridRef}
      className={`bento-grid-container ${textAutoHide ? 'text-auto-hide' : ''}`}
      style={{ '--glow-color': glowColor }}
    >
      {cardData.map((card, index) => (
        <ParticleCard
          key={index}
          className={`bento-card card-${index + 1} cursor-target`}
          style={{ backgroundColor: card.color }}
          disableAnimations={disableAnimations}
          particleCount={enableStars ? particleCount : 0}
          glowColor={glowColor}
          enableTilt={enableTilt}
          clickEffect={clickEffect}
          enableMagnetism={enableMagnetism}
        >
          <div className="card-content">
            <p className="card-label">{card.label}</p>
            <h3 className="card-title">{card.title}</h3>
            <p className="card-description">{card.description}</p>
          </div>
        </ParticleCard>
      ))}
    </div>
  );
};

export default MagicBento;