import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const CustomCursor = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [cursorVariant, setCursorVariant] = useState('default');
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const mouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: e.clientX,
        y: e.clientY
      });
    };

    const mouseEnter = () => setIsVisible(true);
    const mouseLeave = () => setIsVisible(false);

    window.addEventListener('mousemove', mouseMove);
    document.addEventListener('mouseenter', mouseEnter);
    document.addEventListener('mouseleave', mouseLeave);

    return () => {
      window.removeEventListener('mousemove', mouseMove);
      document.removeEventListener('mouseenter', mouseEnter);
      document.removeEventListener('mouseleave', mouseLeave);
    };
  }, []);

  useEffect(() => {
    // Add event listeners for hover effects
    const addHoverListeners = () => {
      // Buttons and interactive elements
      const interactiveElements = document.querySelectorAll('button, a, [role="button"], input, textarea');
      
      interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', () => setCursorVariant('hover'));
        element.addEventListener('mouseleave', () => setCursorVariant('default'));
      });

      // Text elements
      const textElements = document.querySelectorAll('h1, h2, h3, h4, h5, h6, p, span');
      textElements.forEach(element => {
        element.addEventListener('mouseenter', () => setCursorVariant('text'));
        element.addEventListener('mouseleave', () => setCursorVariant('default'));
      });
    };

    // Wait for DOM to be ready
    const timer = setTimeout(addHoverListeners, 100);
    
    // Re-run when route changes
    const observer = new MutationObserver(addHoverListeners);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, []);

  const variants = {
    default: {
      x: mousePosition.x - 16,
      y: mousePosition.y - 16,
      scale: 1,
      backgroundColor: "hsl(var(--accent))",
      mixBlendMode: "difference" as const,
    },
    hover: {
      x: mousePosition.x - 24,
      y: mousePosition.y - 24,
      scale: 1.5,
      backgroundColor: "hsl(var(--accent))",
      mixBlendMode: "difference" as const,
    },
    text: {
      x: mousePosition.x - 20,
      y: mousePosition.y - 20,
      scale: 1.2,
      backgroundColor: "hsl(var(--primary))",
      mixBlendMode: "difference" as const,
    }
  };

  const trailVariants = {
    default: {
      x: mousePosition.x - 6,
      y: mousePosition.y - 6,
      scale: 0.3,
    }
  };

  return (
    <>
      <style dangerouslySetInnerHTML={{
        __html: `
          * {
            cursor: none !important;
          }
          
          body {
            cursor: none !important;
          }
        `
      }} />
      
      {isVisible && (
        <>
          {/* Main cursor */}
          <motion.div
            className="fixed top-0 left-0 w-8 h-8 rounded-full pointer-events-none z-[9999] shadow-glow"
            variants={variants}
            animate={cursorVariant}
            transition={{
              type: "spring",
              stiffness: 500,
              damping: 28,
              mass: 0.5
            }}
          />
          
          {/* Cursor trail */}
          <motion.div
            className="fixed top-0 left-0 w-3 h-3 rounded-full pointer-events-none z-[9998] bg-accent/40"
            variants={trailVariants}
            animate="default"
            transition={{
              type: "spring",
              stiffness: 200,
              damping: 20,
              mass: 0.8
            }}
          />
          
          {/* Outer ring */}
          <motion.div
            className="fixed top-0 left-0 w-12 h-12 rounded-full border border-accent/30 pointer-events-none z-[9997]"
            animate={{
              x: mousePosition.x - 24,
              y: mousePosition.y - 24,
            }}
            transition={{
              type: "spring",
              stiffness: 100,
              damping: 15,
              mass: 1
            }}
          />
        </>
      )}
    </>
  );
};

export default CustomCursor;