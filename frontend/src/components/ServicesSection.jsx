import React, { useState, useRef, useLayoutEffect } from "react";
import { motion, useInView } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

 export function ServicesSection() {
  const sectionRef = useRef(null);
const trackRef = useRef(null);
      const containerRef = useRef(null);
      const isInView = useInView(containerRef, { once: true, margin: "-100px" });
      const [activeIndex, setActiveIndex] = useState(null);
      

      useLayoutEffect(() => {
        const ctx = gsap.context(() => {
          gsap.from(".service-row", {
            y: 80,
            opacity: 0,
            duration: 1,
            ease: "power3.out",
            stagger: 0.15,
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 70%",
            },
          });
        }, containerRef);

        return () => ctx.revert();
      }, []);

      const services = [
        {
          number: "01",
          title: "Performance Marketing",
          description: "ROI-focused campaigns designed to acquire, convert, and scale customers across paid channels.",
          tags: [
            "Google Ads",
            "Meta Ads (Facebook & Instagram)",
            "LinkedIn Ads",
            "Funnel Optimization",
            "Conversion Rate Optimization (CRO)",
          ],
          icon: "◆",
          image: "/images/performance.jpeg",
        },
        {
          number: "02",
          title: "Branding & Creative",
          description: "Strategic branding and high-impact creative that builds trust, recall, and emotional connection.",
          tags: [
            "Brand Strategy",
            "Visual Identity",
            "Ad Creatives",
            "Video Production",
          ],
          icon: "◇",
          image: "/images/branding.jpeg",
        },
        {
          number: "03",
          title: "Web & Product",
          description: "High-performance digital experiences built to convert, scale, and deliver exceptional UX.",
          tags: [
            "Website Design",
            "Landing Pages",
            "UI/UX Design",
            "Web Development",
            "Optimization & Speed",
          ],
          icon: "○",
          image: "/images/web.png",
        },
        {
          number: "04",
          title: "Growth & Analytics",
          description: "Data-driven growth systems that turn insights into measurable business outcomes.",
          tags: [
            "Growth Strategy",
            "Marketing Analytics",
            "Tracking & Attribution",
            "A/B Testing",
          ],
          icon: "□",
          image: "/images/growth.webp",
        },
      ];

      return (
        <section
          id="services"
          ref={containerRef}
          className="py-32 relative overflow-hidden bg-background dark:bg-black"
        >
          {/* Noise overlay */}
          <div className="absolute inset-0 noise-overlay z-[2] hidden dark:block" />

          <div className="container mx-auto px-6 md:px-12 relative z-10">
            {/* Section Header */}
            <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-20 gap-8">
              <div>
                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    className="text-sm tracking-[0.3em] uppercase mb-4 text-primary"
                >
                  What We Do
                </motion.p>
                <motion.h2
                  initial={{ opacity: 0, y: 40 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.1 }}
                  className="text-4xl md:text-6xl font-bold tracking-tight
                             text-foreground dark:text-white"
                >
                  Services that<br />
                  <span className="text-primary dark:gradient-text">
                    drive results
                  </span>
                </motion.h2>
              </div>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2 }}
                className="text-muted-foreground dark:text-gray-400 max-w-md"
              >
                We blend creativity with strategy to deliver marketing solutions that transform businesses and create lasting impact.
              </motion.p>
            </div>

            <div className="space-y-0">
              {services.map((service, index) => (
                <motion.div
                  key={service.number}
                  initial={{ opacity: 0, y: 40 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.1 * (index + 3) }}
                  onHoverStart={() => setActiveIndex(index)}
                  onHoverEnd={() => setActiveIndex(null)}
                  className="service-row group relative border-t py-10 md:py-14 cursor-pointer overflow-hidden
                             bg-background dark:bg-transparent"
                  style={{ borderColor: 'var(--border)' }}
                >
                  {/* Animated background on hover */}
                  <motion.div
                    className="absolute inset-0"
                    style={{ 
                      background: document.documentElement.classList.contains("dark")
                        ? 'linear-gradient(to right, oklch(0.6 0.25 25 / 0.12), oklch(0.6 0.25 25 / 0.06), transparent)'
                        : 'linear-gradient(to right, var(--primary)/0.04, var(--primary)/0.02, transparent)'
                    }}
                    initial={{ x: "-100%" }}
                    animate={{ x: activeIndex === index ? "0%" : "-100%" }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  />

                  <div className="relative flex flex-col md:flex-row md:items-start gap-6 md:gap-12">

                    {/* Hover Image (Left) */}
                    <div className="hidden md:block w-[220px] shrink-0">
                      <motion.img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-[140px] object-cover rounded-xl
                                   shadow-md dark:shadow-lg"
                        initial={{ opacity: 0, x: -20, scale: 0.95 }}
                        animate={
                          activeIndex === index
                            ? { opacity: 1, x: 0, scale: 1 }
                            : { opacity: 0, x: -20, scale: 0.95 }
                        }
                        transition={{ duration: 0.3, ease: "easeOut" }}
                      />
                    </div>
                    {/* Number with animated icon */}
                    <div className="flex items-center gap-4">
                      <span className="font-mono text-sm" style={{ color: 'var(--primary)' }}>
                        {service.number}
                      </span>
                      <motion.span
                        className="text-2xl"
                        style={{ color: 'var(--primary)' }}
                        animate={{
                          rotate: activeIndex === index ? 180 : 0,
                          scale: activeIndex === index ? 1.2 : 1,
                        }}
                        transition={{ duration: 0.3 }}
                      >
                        {service.icon}
                      </motion.span>
                    </div>

                    <div className="flex-1">
                      <motion.h3
                        className="mb-4 transition-all
                                   text-2xl md:text-4xl font-semibold
                                   text-foreground dark:text-white"
                        animate={{
                          color: activeIndex === index ? "var(--primary)" : undefined,
                          scale: activeIndex === index ? 1.08 : 1,
                          fontWeight: activeIndex === index ? 800 : 600,
                        }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                      >
                        {service.title}
                      </motion.h3>

                      <p className="text-muted-foreground dark:text-gray-400 max-w-xl mb-6
                                  transition-colors"
                         style={{
                           color: activeIndex === index ? "var(--foreground)" : undefined,
                         }}
                      >
                        {service.description}
                      </p>

                      {/* Tags with staggered animation */}
                      <div className="flex flex-wrap gap-2">
                        {service.tags.map((tag, tagIndex) => (
                          <motion.span
                            key={tag}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={isInView ? { opacity: 1, scale: 1 } : {}}
                            transition={{ delay: 0.1 * (index + 3) + tagIndex * 0.05 }}
                            whileHover={{
                              scale: 1.05,
                              backgroundColor: "var(--primary)/0.2",
                              borderColor: "var(--primary)/0.5",
                            }}
                            className="px-3 py-1 text-xs border rounded-full 
                                       text-muted-foreground dark:text-gray-400 transition-colors"
                            style={{ borderColor: 'var(--border)' }}
                          >
                            {tag}
                          </motion.span>
                        ))}
                      </div>
                    </div>

                    {/* Animated arrow button */}
                    <motion.button
                      className="hidden md:flex w-14 h-14 rounded-full border items-center justify-center transition-all"
                      style={{ 
                        borderColor: activeIndex === index
                          ? 'var(--primary)'
                          : document.documentElement.classList.contains("dark")
                            ? 'var(--border)'
                            : 'var(--border)',
                        background: activeIndex === index ? 'var(--primary)' : 'transparent'
                      }}
                      animate={{
                        rotate: activeIndex === index ? 45 : 0,
                      }}
                      transition={{ duration: 0.3 }}
                    >
                      <svg
                        className="w-5 h-5"
                        style={{
                          color:
                            activeIndex === index
                              ? 'white'
                              : 'var(--foreground)',
                        }}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          d="M7 17L17 7M17 7H7M17 7v10"
                        />
                      </svg>
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
          {/* Services Visual Image */}
          <div className="relative mt-32">
            <div className="container mx-auto px-6 md:px-12 flex justify-center">
              <img
                src="/images/services.webp"
                alt="Fabulous Media Services"
                className="w-full max-w-6xl rounded-3xl shadow-2xl border border-border dark:border-white/10"
              />
            </div>
          </div>
        </section>
      );
    }
