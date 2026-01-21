import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const images = [
  { src: "/images/creative-digital-marketing-campaign.jpg", speed: 0.5 },
  { src: "/images/brand-strategy-workshop.png", speed: -0.3 },
  { src: "/images/modern-web-design-interface.jpg", speed: 0.7 },
  { src: "/images/social-media-content.png", speed: -0.5 },
];

export default function ParallaxGallery() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const yTransforms = images.map((image) => 
    useTransform(scrollYProgress, [0, 1], [0, image.speed * 200])
  );

  return (
    <div ref={containerRef} className="relative py-32 overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {images.map((image, index) => {
            const y = yTransforms[index];

            return (
              <motion.div 
                key={index} 
                style={{ y }} 
                className={`relative ${index % 2 === 0 ? "mt-12" : ""}`}
              >
                <motion.div
                  className="relative aspect-[3/4] rounded-2xl overflow-hidden group"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                >
                  <img
                    src={image.src}
                    alt={`Gallery image ${index + 1}`}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  
                  {/* Red overlay on hover */}
                  <motion.div
                    className="absolute inset-0"
                    style={{ background: 'oklch(0.6 0.25 25 / 0.3)' }}
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                  
                  {/* Glowing border */}
                  <div 
                    className="absolute inset-0 rounded-2xl border transition-colors duration-300 group-hover:border-red-500/50"
                    style={{ borderColor: 'transparent' }}
                  />
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}