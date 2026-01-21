import { useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

export function CardItem({
  card,
  index,
  totalCards,
  scrollYProgress,
  hoveredIndex,
  setHoveredIndex,
}) {
  const springConfig = { stiffness: 100, damping: 30, restDelta: 0.001 };

  const progress = useTransform(
    scrollYProgress,
    [index * 0.15, (index + 1) * 0.15, (index + 2) * 0.15],
    [100, 0, -100]
  );
  const scale = useTransform(
    scrollYProgress,
    [index * 0.15, (index + 1) * 0.15, (index + 2) * 0.15],
    [0.8, 1, 0.95]
  );
  const rotateX = useTransform(
    scrollYProgress,
    [index * 0.15, (index + 1) * 0.15],
    [15, 0]
  );
  const opacity = useTransform(
    scrollYProgress,
    [index * 0.15, (index + 0.5) * 0.15, (index + 1.5) * 0.15, (index + 2) * 0.15],
    [0, 1, 1, 0]
  );

  const y = useSpring(progress, springConfig);
  const scaleSpring = useSpring(scale, springConfig);

  return (
    <motion.div
      style={{
        y,
        scale: scaleSpring,
        rotateX,
        opacity,
        zIndex: totalCards - index,
      }}
      onHoverStart={() => setHoveredIndex(index)}
      onHoverEnd={() => setHoveredIndex(null)}
      className="absolute inset-0 preserve-3d cursor-pointer"
    >
      <div 
        className="relative w-full aspect-[16/10] rounded-3xl overflow-hidden border group"
        style={{ 
          background: 'oklch(0.08 0 0)',
          borderColor: 'oklch(0.2 0 0)'
        }}
      >
        <img
          src={card.image || "/placeholder.svg"}
          alt={card.title}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />

        {/* Overlay */}
        <div 
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(to top, oklch(0.05 0 0), oklch(0.05 0 0 / 0.5), transparent)'
          }}
        />

        {/* Red accent glow on hover */}
        <motion.div
          className="absolute inset-0"
          style={{ background: 'oklch(0.6 0.25 25 / 0.1)' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: hoveredIndex === index ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        />

        {/* Content */}
        <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
          <motion.span
            className="inline-block px-4 py-1 mb-4 text-xs tracking-[0.2em] uppercase rounded-full border"
            style={{ 
              background: 'oklch(0.6 0.25 25 / 0.2)',
              color: 'oklch(0.6 0.25 25)',
              borderColor: 'oklch(0.6 0.25 25 / 0.3)'
            }}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
          >
            {card.category}
          </motion.span>
          <h3 className="text-3xl md:text-5xl font-bold mb-3 text-white">{card.title}</h3>
          <p className="text-gray-400 max-w-xl">{card.description}</p>
        </div>

        {/* Corner accent */}
        <div className="absolute top-6 right-6">
          <motion.div
            className="w-14 h-14 rounded-full border-2 flex items-center justify-center transition-all duration-300"
            style={{ 
              borderColor: 'oklch(0.6 0.25 25 / 0.5)',
              background: hoveredIndex === index ? 'oklch(0.6 0.25 25)' : 'transparent'
            }}
            whileHover={{ scale: 1.1, rotate: 45 }}
          >
            <svg
              className="w-5 h-5 transition-colors"
              style={{ 
                color: hoveredIndex === index ? 'white' : 'oklch(0.6 0.25 25)'
              }}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M17 7H7M17 7v10" />
            </svg>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

export default function CardStack({ cards }) {
  const containerRef = useRef(null);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  return (
    <div ref={containerRef} className="relative min-h-[200vh] perspective-1000">
      <div className="sticky top-20 h-screen flex items-center justify-center overflow-hidden">
        <div className="relative w-full max-w-5xl mx-auto px-6">
          {cards.map((card, index) => (
            <CardItem
              key={card.title}
              card={card}
              index={index}
              totalCards={cards.length}
              scrollYProgress={scrollYProgress}
              hoveredIndex={hoveredIndex}
              setHoveredIndex={setHoveredIndex}
            />
          ))}
        </div>
      </div>
    </div>
  );
}