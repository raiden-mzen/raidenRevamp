import React, { useCallback, useEffect, useMemo, useRef, useState, memo } from 'react';
import '../styles/LogoLoop.css';

const useResizeObserver = (ref, onResize) => {
  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new ResizeObserver(entries => {
      onResize(entries[0].contentRect);
    });

    observer.observe(element);
    return () => observer.disconnect();
  }, [ref, onResize]);
};

const useImageLoader = (logos, onImagesLoaded) => {
  useEffect(() => {
    const imagePromises = logos
      .filter(logo => logo.type === 'image')
      .map(logo => new Promise((resolve, reject) => {
        const img = new Image();
        img.src = logo.src;
        img.onload = resolve;
        img.onerror = reject;
      }));

    if (imagePromises.length === 0) {
      onImagesLoaded();
      return;
    }

    Promise.all(imagePromises)
      .then(() => onImagesLoaded())
      .catch(error => console.error("Error loading images:", error));
  }, [logos, onImagesLoaded]);
};

const useAnimationLoop = (isReady, logos, speed, direction, pauseOnHover, hoverSpeed) => {
  const containerRef = useRef(null);
  const logosRef = useRef(null);
  const [containerWidth, setContainerWidth] = useState(0);
  const [logosWidth, setLogosWidth] = useState(0);
  const isHovering = useRef(false);

  const onResizeContainer = useCallback(rect => setContainerWidth(rect.width), []);
  const onResizeLogos = useCallback(rect => setLogosWidth(rect.width), []);

  useResizeObserver(containerRef, onResizeContainer);
  useResizeObserver(logosRef, onResizeLogos);

  const animationRef = useRef(null);
  const positionRef = useRef(0);
  const lastTimeRef = useRef(0);

  const loop = useCallback(time => {
    if (lastTimeRef.current === 0) {
      lastTimeRef.current = time;
      animationRef.current = requestAnimationFrame(loop);
      return;
    }

    const deltaTime = time - lastTimeRef.current;
    lastTimeRef.current = time;

    const currentSpeed = isHovering.current && pauseOnHover ? (hoverSpeed !== undefined ? hoverSpeed : 0) : speed;
    const step = (currentSpeed * deltaTime) / 1000;

    if (direction === 'right') {
      positionRef.current -= step;
      if (positionRef.current <= -logosWidth) {
        positionRef.current += logosWidth;
      }
    } else {
      positionRef.current += step;
      if (positionRef.current >= logosWidth) {
        positionRef.current -= logosWidth;
      }
    }

    if (logosRef.current) {
      logosRef.current.style.transform = `translateX(${-positionRef.current}px)`;
    }

    animationRef.current = requestAnimationFrame(loop);
  }, [speed, direction, logosWidth, pauseOnHover, hoverSpeed]);

  useEffect(() => {
    if (isReady && logosWidth > 0 && containerWidth > 0) {
      const requiredLogos = Math.ceil(containerWidth / logosWidth) + 1;
      if (logos.length < requiredLogos * 2) {
        // This is a simplified check. A more robust implementation might adjust this.
      }
      
      if (direction === 'right') {
        positionRef.current = logosWidth;
      } else {
        positionRef.current = 0;
      }
      
      animationRef.current = requestAnimationFrame(loop);
    }
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isReady, logosWidth, containerWidth, loop, logos.length, direction]);

  const handleMouseEnter = useCallback(() => {
    isHovering.current = true;
  }, []);

  const handleMouseLeave = useCallback(() => {
    isHovering.current = false;
  }, []);

  return { containerRef, logosRef, containerWidth, logosWidth, handleMouseEnter, handleMouseLeave };
};

export const LogoLoop = memo(
  ({
    logos,
    speed = 120,
    direction = 'left',
    width = '100%',
    logoHeight = 28,
    logoSize,
    logoColor, // Add this line
    gap = 32,
    pauseOnHover,
    hoverSpeed,
    fadeOut = false,
    fadeOutColor,
    scaleOnHover = false,
    renderItem,
    ariaLabel = 'Partner logos',
    className,
    style
  }) => {
    const [isReady, setIsReady] = useState(false);

    const onImagesLoaded = useCallback(() => {
      setIsReady(true);
    }, []);

    useImageLoader(logos, onImagesLoaded);

    const {
      containerRef,
      logosRef,
      containerWidth,
      logosWidth,
      handleMouseEnter,
      handleMouseLeave
    } = useAnimationLoop(isReady, logos, speed, direction, pauseOnHover, hoverSpeed);

    const requiredLogosCount = useMemo(() => {
      if (logosWidth > 0 && containerWidth > 0) {
        return Math.ceil(containerWidth / logosWidth) + 1;
      }
      return 1;
    }, [containerWidth, logosWidth]);

    const repeatedLogos = useMemo(() => {
      const repeated = [];
      for (let i = 0; i < requiredLogosCount; i++) {
        repeated.push(...logos);
      }
      return repeated;
    }, [logos, requiredLogosCount]);

    const customStyles = {
      '--logoloop-gap': `${gap}px`,
      '--logoloop-logoHeight': `${logoHeight}px`,
      ...(fadeOutColor && { '--logoloop-fadeColor': fadeOutColor }),
      ...style
    };

    const renderLogoItem = (logo, index) => {
      const key = `${logo.title}-${index}`;
      const itemContent = renderItem ? renderItem(logo, index) : (
        logo.type === 'image' ? (
          <img src={logo.src} alt={logo.alt || ''} className="logoloop__logo" />
        ) : (
          <div className="logoloop__logo">
            {React.cloneElement(logo.node, { size: logoSize, color: logoColor })}
          </div>
        )
      );

      return (
        <div className="logoloop__item cursor-target" key={key}>
          {logo.href ? (
            <a href={logo.href} target="_blank" rel="noopener noreferrer" aria-label={logo.title}>
              {itemContent}
            </a>
          ) : (
            itemContent
          )}
        </div>
      );
    };

    return (
      <div
        ref={containerRef}
        className={`logoloop ${fadeOut ? 'logoloop--fade' : ''} ${className || ''}`}
        style={{ width, ...customStyles }}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        role="group"
        aria-label={ariaLabel}
      >
        <div
          className="logoloop__inner"
          style={{
            '--logoloop-scale-on-hover': scaleOnHover ? 1.2 : 1
          }}
        >
          <div className="logoloop__logos" ref={logosRef}>
            {repeatedLogos.map(renderLogoItem)}
          </div>
          <div className="logolooping__logos" aria-hidden="true">
            {repeatedLogos.map(renderLogoItem)}
          </div>
        </div>
      </div>
    );
  }
);

LogoLoop.displayName = 'LogoLoop';

export default LogoLoop;