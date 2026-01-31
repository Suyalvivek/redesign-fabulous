import React, { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useInView } from "framer-motion";

export function ServicesSection() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });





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
      image: "/images/performance.png",
      link: "/services/growth-marketing",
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
      image: "/images/branding.png",
      link: "/services/content-brand",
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
      link: "/services/ux-technology",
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
      image: "/images/growth.png",
      link: "/services/conversion-cro",
    },
  ];

  return (
    <section
      id="services"
      ref={containerRef}
      className="py-32 relative overflow-hidden bg-background"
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
              className="text-sm tracking-[0.3em] uppercase mb-4"
              style={{ color: "#ff1e1e" }}
            >
              What We Do
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-6xl font-bold tracking-tight
                             text-foreground"
            >
              Services that<br />
              <span style={{ color: "#ff1e1e" }}>
                drive results
              </span>
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="text-muted-foreground max-w-md"
          >
            We blend creativity with strategy to deliver marketing solutions that transform businesses and create lasting impact.
          </motion.p>
        </div>

        <div className="space-y-0">
          {services.map((service, index) => (
            <Link to={service.link} key={service.number}>
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.1 * (index + 3) }}
                className="group relative border-t py-10 md:py-14 cursor-pointer overflow-hidden
                             bg-background transition-colors hover:bg-muted/5"
                style={{ borderColor: 'var(--border)' }}
              >

                <div className="relative flex flex-col md:flex-row md:items-start gap-6 md:gap-12">

                  {/* Static Image (Left) */}
                  <div className="hidden md:block w-[220px] shrink-0">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-[140px] object-cover rounded-xl shadow-md"
                    />
                  </div>
                  {/* Number with animated icon */}
                  <div className="flex items-center gap-4">
                    <span className="font-mono text-sm" style={{ color: "#ff1e1e" }}>
                      {service.number}
                    </span>
                    <motion.span
                      className="text-2xl"
                      style={{ color: "#ff1e1e" }}
                    >
                      {service.icon}
                    </motion.span>
                  </div>

                  <div className="flex-1">
                    <motion.h3
                      className="mb-4 text-2xl md:text-4xl font-semibold"
                      style={{ color: "#ff1e1e" }}
                    >
                      {service.title}
                    </motion.h3>

                    <p className="text-muted-foreground max-w-xl mb-6"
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
                            backgroundColor: "rgba(255,30,30,0.25)",
                            borderColor: "rgba(255,30,30,0.6)",
                            transition: { duration: 0.15, ease: "easeOut" }
                          }}
                          className="px-3 py-1 text-xs border rounded-full 
                                       text-muted-foreground transition-none"
                          style={{ borderColor: 'var(--border)' }}
                        >
                          {tag}
                        </motion.span>
                      ))}
                    </div>
                  </div>

                  {/* Static arrow button */}
                  <div
                    className="hidden md:flex w-14 h-14 rounded-full border items-center justify-center transition-all group-hover:border-red-500 group-hover:text-red-500"
                    style={{
                      borderColor: 'var(--border)',
                    }}
                  >
                    <svg
                      className="w-5 h-5"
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
                  </div>
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      </div>
      {/* Services Visual Image */}
      {/* <div className="relative mt-32">
        <div className="container mx-auto px-6 md:px-12 flex justify-center">
          <img
            src="/images/services.webp"
            alt="Fabulous Media Services"
            className="w-full max-w-6xl rounded-3xl shadow-2xl border border-border dark:border-white/10"
          />
        </div>
      </div> */}
    </section>
  );
}
