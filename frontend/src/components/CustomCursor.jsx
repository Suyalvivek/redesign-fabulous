import React, { useState, useRef, useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export function CustomCursor() {
  const cursorRef = useRef(null);
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [cursorText, setCursorText] = useState("");

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 25, stiffness: 400 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    const moveCursor = (e) => {
      cursorX.set(e.clientX - 16);
      cursorY.set(e.clientY - 16);
      setIsVisible(true);
    };

    const handleMouseEnter = (e) => {
      setIsHovering(true);
      const target = e.target;
      const text = target.getAttribute("data-cursor-text");
      if (text) setCursorText(text);
    };

    const handleMouseLeave = () => {
      setIsHovering(false);
      setCursorText("");
    };

    window.addEventListener("mousemove", moveCursor);

    const interactiveElements = document.querySelectorAll("a, button, [data-cursor-hover], input, textarea");

    interactiveElements.forEach((el) => {
      el.addEventListener("mouseenter", handleMouseEnter);
      el.addEventListener("mouseleave", handleMouseLeave);
    });

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      interactiveElements.forEach((el) => {
        el.removeEventListener("mouseenter", handleMouseEnter);
        el.removeEventListener("mouseleave", handleMouseLeave);
      });
    };
  }, [cursorX, cursorY]);

  return (
    <>
      <motion.div
        ref={cursorRef}
        className="fixed top-0 left-0 pointer-events-none z-[9999] hidden md:flex items-center justify-center"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          opacity: isVisible ? 1 : 0,
        }}
        animate={{
          width: isHovering ? (cursorText ? 100 : 64) : 32,
          height: isHovering ? (cursorText ? 100 : 64) : 32,
        }}
        transition={{ duration: 0.2 }}
      >
        <motion.div
          className="absolute inset-0 rounded-full border-2 mix-blend-difference"
          animate={{
            borderColor: isHovering ? "oklch(0.6 0.25 25)" : "rgba(255, 255, 255, 1)",
            scale: isHovering ? 1 : 1,
          }}
        />

        <motion.div
          className="absolute rounded-full bg-white mix-blend-difference"
          animate={{
            width: isHovering ? 0 : 8,
            height: isHovering ? 0 : 8,
          }}
        />

        {cursorText && (
          <motion.span
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            className="text-xs font-medium text-white mix-blend-difference"
          >
            {cursorText}
          </motion.span>
        )}
      </motion.div>

      <motion.div
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-primary pointer-events-none z-[9998] hidden md:block"
        style={{
          x: useSpring(cursorX, { damping: 50, stiffness: 200 }),
          y: useSpring(cursorY, { damping: 50, stiffness: 200 }),
          opacity: isVisible ? 0.5 : 0,
        }}
      />
    </>
  );
}