import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import ParallaxGallery from "./ParallaxGallery";
import { RevealText } from "./RevealText";
import { AnimatedCounter } from "./AnimatedCounter";


const stats = [
  { value: 17, suffix: "+", label: "Years of Excellence" },
  { value: 500, suffix: "+", label: "Happy Clients" },
  { value: 2000, suffix: "+", label: "Projects Delivered" },
  { value: 5, suffix: "", label: "Global Offices" },
];

export  function AboutSection() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <section id="about" ref={containerRef} className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 noise-overlay" />

      <div className="container mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              className="text-sm tracking-[0.3em] uppercase mb-4"
              style={{ color: 'var(--primary)' }}
            >
              About Us
            </motion.p>

            <RevealText className="text-4xl md:text-5xl font-bold tracking-tight mb-6 text-foreground dark:text-white">
              Marketing that drives ROI
            </RevealText>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 }}
              className="text-muted-foreground text-lg mb-8"
            >
              We are an "Invite Only" 360° Marketing Agency with a proven track record since 2008. Our mission is
              simple: increased turnovers, not just followers.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4 }}
              className="text-muted-foreground mb-8"
            >
              From startups to enterprises, we blend innovation with execution seamlessly, delivering creative,
              development, conversion, and engagement solutions that transform businesses.
            </motion.p>

            <motion.a
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5 }}
              href="#contact"
              className="inline-flex items-center gap-2 hover:gap-4 transition-all group"
              style={{ color: 'var(--primary)' }}
            >
              <span className="relative">
                Work with us
                <span 
                  className="absolute -bottom-1 left-0 w-full h-[1px] scale-x-0 group-hover:scale-x-100 transition-transform origin-left"
                  style={{ background: 'var(--primary)' }}
                />
              </span>
              <motion.svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </motion.svg>
            </motion.a>
          </div>

          <motion.div style={{ y }} className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 40, rotateY: -15 }}
                animate={isInView ? { opacity: 1, y: 0, rotateY: 0 } : {}}
                transition={{ delay: 0.1 * (index + 4), duration: 0.6 }}
                whileHover={{
                  scale: 1.05,
                  rotateY: 5,
                  boxShadow: "0 0 30px var(--primary-shadow-dark)",
                }}
                className="relative p-6 rounded-2xl border transition-all duration-300 cursor-pointer group"
                style={{ 
                  background: 'var(--card)',
                  borderColor: 'var(--border)'
                }}
              >
                <div className="flex items-end gap-1 mb-2">
                  <AnimatedCounter
                    value={stat.value}
                    suffix={stat.suffix}
                    className="text-4xl md:text-5xl font-bold gradient-text"
                  />
                </div>
                <p className="text-muted-foreground text-sm group-hover:text-foreground transition-colors">
                  {stat.label}
                </p>

                {/* Animated corner accent */}
                <motion.div
                  className="absolute top-2 right-2 w-2 h-2 rounded-full"
                  style={{ background: 'var(--primary)' }}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.1 * (index + 6) }}
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Parallax Gallery */}
      <ParallaxGallery />
    </section>
  );
}