import React, { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';

export function HeroSection() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true });
  const [particles, setParticles] = useState([]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  // Generate floating particles
  useEffect(() => {
    const newParticles = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 4 + 1,
      duration: Math.random() * 20 + 10,
      delay: Math.random() * 5,
    }));
    setParticles(newParticles);
  }, []);

  const titleWords = ["360°", "Marketing", "Agency"];

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden transition-colors duration-500"
    >
      {/* Background Video */}
      {/* <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <iframe
          className="absolute top-1/2 left-1/2 w-[177.78vh] h-[100vh]
                     -translate-x-1/2 -translate-y-1/2
                     min-w-full min-h-full"
          src="https://www.youtube.com/embed/0MTPQ1IVMII?autoplay=1&mute=1&controls=0&loop=1&playlist=0MTPQ1IVMII&modestbranding=1&showinfo=0&rel=0"
          title="Fabulous Media Background Video"
          frameBorder="0"
          allow="autoplay; fullscreen"
          autoPlay
          muted 
          loop
        />
      </div> */}

      {/* Light Mode Overlay */}
      <div className="absolute inset-0 z-[1] bg-background dark:hidden" />

      {/* Dark Mode Overlay */}
      <div className="absolute inset-0 z-[1] hidden dark:block 
                      bg-gradient-to-b from-black/95 via-black/85 to-black/95" />
      {/* Animated Background Particles - Subtle contrast for both modes */}
      <div className="absolute inset-0 z-[2]">
        {particles.map((particle) => (
          <motion.div
            key={particle.id}
            className="absolute rounded-full bg-primary/5 dark:bg-red-500/35"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
              duration: particle.duration,
              delay: particle.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Gradient Orb - Dark mode only */}
      <motion.div
        className="absolute inset-0 hidden dark:flex items-center justify-center z-[3]"
        style={{ y, opacity }}
      >
        <motion.div
          className="absolute w-[600px] md:w-[800px] h-[600px] md:h-[800px] rounded-full 
                     bg-gradient-to-r from-red-600/40 via-red-700/30 to-red-800/40
                     blur-[120px] md:blur-[160px]"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>

      {/* Main Content */}
      <motion.div
        style={{ y: useTransform(scrollYProgress, [0, 1], [0, 100]) }}
        className="relative z-10 container mx-auto px-6 md:px-12 text-center 
                   text-primary dark:text-red-400"
      >
        {/* Award Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <span className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-primary/20 dark:border-red-600/30 bg-background/50 dark:bg-red-600/10 backdrop-blur-md shadow-sm">
            <motion.span
              className="w-2 h-2 rounded-full bg-primary"
              animate={{ 
                scale: [1, 1.3, 1], 
                opacity: [1, 0.7, 1],
                boxShadow: [
                  '0 0 0 0 rgba(var(--color-primary-rgb), 0.7)',
                  '0 0 0 8px rgba(var(--color-primary-rgb), 0)',
                  '0 0 0 0 rgba(var(--color-primary-rgb), 0)'
                ]
              }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <span className="text-primary dark:text-red-500 text-xs tracking-[0.3em] uppercase font-bold">
              Award-Winning Agency
            </span>
          </span>
        </motion.div>

        {/* Divider below CTA */}
        <div className="mt-12 w-full max-w-5xl mx-auto border-t border-border dark:border-white/10" />

        {/* Main Heading - Fixed contrast for light mode */}
        <h1 className="text-primary dark:text-red-500 text-6xl md:text-8xl lg:text-[140px] font-bold leading-[1.05] tracking-tighter mb-8 transition-colors duration-500">
          {titleWords.map((word, index) => (
            <div key={index} className="overflow-visible">
              <motion.div
                initial={{ y: "100%" }}
                animate={isInView ? { y: 0 } : {}}
                transition={{
                  duration: 0.8,
                  delay: index * 0.1,
                  ease: [0.76, 0, 0.24, 1],
                }}
              >
                {index === 0 ? (
                  <span className="inline-block text-primary">
                    360
                    <motion.span
                      className="inline-block cursor-pointer origin-center"
                      whileHover={{ rotate: 360, transition: { duration: 0.6 } }}
                    >
                      °
                    </motion.span>
                  </span>
                ) : index === 1 ? (
                  <span className="inline-block text-white">
                    {word}
                  </span>
                ) : (
                  <span className="inline-block">{word}</span>
                )}
              </motion.div>
            </div>
          ))}
        </h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-primary/90 dark:text-red-400 text-xl md:text-2xl font-light mb-4 transition-colors duration-500"
        >
          Driving Growth & ROI Since 2008
        </motion.p>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mb-12"
        >
          <span className="text-primary text-xs tracking-[0.3em] uppercase transition-colors duration-500">Scroll</span>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          {/* Primary CTA - Switches style for Light Mode */}
          <button className="group relative px-10 py-4 rounded-full font-bold overflow-hidden bg-primary dark:bg-gradient-to-r dark:from-red-600 dark:to-red-800 text-white shadow-xl shadow-border dark:shadow-primary/30 transition-all duration-300 flex items-center gap-3 active:scale-95">
            <span className="relative z-10">View Our Work</span>
            <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>

          {/* Secondary CTA */}
          <button className="px-10 py-4 rounded-full font-bold border border-border dark:border-gray-700 bg-background dark:bg-transparent text-foreground dark:text-white hover:bg-muted dark:hover:bg-white dark:hover:text-black transition-all duration-300 active:scale-95">
            Get Started
          </button>
        </motion.div>
      </motion.div>

      {/* Bottom Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1 }}
          className="absolute bottom-12 left-0 right-0 z-10"
        >
          
          <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-6 md:gap-0 pt-8">
            <div className="text-muted-foreground dark:text-red-400 text-sm tracking-wider font-medium transition-colors duration-500">
              INDIA • US • UK • CANADA • UAE
            </div>
            <div className="flex gap-12">
              <div className="text-right">
                <div className="text-foreground dark:text-red-500 text-4xl font-bold transition-colors duration-500">17+</div>
                <div className="text-muted-foreground dark:text-gray-500 text-xs tracking-wider font-bold transition-colors duration-500">YEARS</div>
              </div>
              <div className="text-right">
                <div className="text-primary dark:text-red-500 text-4xl font-bold transition-colors duration-500">500+</div>
                <div className="text-muted-foreground dark:text-gray-500 text-xs tracking-wider font-bold transition-colors duration-500">PROJECTS</div>
              </div>
            </div>
          </div>
        </motion.div>
    </section>
  );
}