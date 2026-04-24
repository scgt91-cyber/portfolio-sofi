import React, { useEffect, useState } from 'react';
import { motion, useSpring, useMotionValue } from 'motion/react';

const CustomCursor: React.FC = () => {
  const [isHovered, setIsHovered] = useState(false);
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { stiffness: 500, damping: 28, mass: 0.5 };
  const springX = useSpring(cursorX, springConfig);
  const springY = useSpring(cursorY, springConfig);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === 'BUTTON' || 
        target.tagName === 'A' || 
        target.closest('button') || 
        target.closest('a') ||
        target.classList.contains('cursor-pointer')
      ) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [cursorX, cursorY]);

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999] mix-blend-difference hidden md:block">
      {/* Main Dot */}
      <motion.div
        style={{
          x: springX,
          y: springY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        className="w-1.5 h-1.5 bg-[#f4efe7] rounded-full absolute"
      />
      
      {/* Print Registration Mark (Crosshair) */}
      <motion.div
        animate={{
          scale: isHovered ? 1.5 : 1,
          rotate: isHovered ? 45 : 0
        }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        style={{
          x: springX,
          y: springY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        className="absolute w-8 h-8 pointer-events-none"
      >
        <div className="absolute top-0 bottom-0 left-1/2 w-[1px] bg-[#f4efe7] -translate-x-1/2"></div>
        <div className="absolute left-0 right-0 top-1/2 h-[1px] bg-[#f4efe7] -translate-y-1/2"></div>
        <div className={`absolute inset-0 border border-[#f4efe7] rounded-full transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`}></div>
      </motion.div>
    </div>
  );
};

export default CustomCursor;
