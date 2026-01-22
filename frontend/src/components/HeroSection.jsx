import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';

const Particles = () => {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    const count = 30;
    const newParticles = Array.from({ length: count }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      delay: Math.random() * 5,
      duration: 10 + Math.random() * 10,
      size: Math.random() > 0.5 ? 'bg-red-500' : 'bg-purple-600',
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className={`absolute w-1 h-1 rounded-full opacity-10 ${p.size}`}
          initial={{ x: 0, y: 0, opacity: 0 }}
          animate={{
            y: [0, -100],
            x: [0, 50],
            opacity: [0, 0.6, 0]
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "linear"
          }}
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
          }}
        />
      ))}
    </div>
  );
};

export function HeroSection() {
  return (
    <section className="relative min-h-screen w-full flex items-center bg-[#0A0A0F] pt-28 pb-12 overflow-hidden">

      {/* Local Styles for Instant Animation */}
      <style>{`
        @keyframes custom-shimmer {
          0% { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }
        .animate-custom-shine {
          background: linear-gradient(110deg, #6b7280 0%, #ffffff 50%, #6b7280 100%);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: custom-shimmer 4s linear infinite;
        }
      `}</style>

      {/* Background Grid */}
      <div
        className="absolute inset-0 z-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(#ef4444 1px, transparent 1px)',
          backgroundSize: '40px 40px',
          maskImage: 'radial-gradient(circle at 50% 50%, black, transparent 80%)'
        }}
      />

      <Particles />

      <div className="container mx-auto px-6 lg:px-12 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">

          {/* LEFT COLUMN (Now Right): Growth Engine (Visual) */}
          <div className="lg:col-span-5 order-2 lg:order-2 flex justify-center">
            <div className="relative w-full max-w-[500px] aspect-square">
              {/* Back Glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-red-500/20 to-purple-600/20 rounded-full blur-[80px]" />

              <svg viewBox="0 0 400 400" className="w-full h-full drop-shadow-2xl">
                <defs>
                  <linearGradient id="growth-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#ef4444" stopOpacity="0.8" />
                    <stop offset="50%" stopColor="#8b5cf6" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#ef4444" stopOpacity="0.8" />
                  </linearGradient>
                  <filter id="glow">
                    <feGaussianBlur stdDeviation="4" result="coloredBlur" />
                    <feMerge>
                      <feMergeNode in="coloredBlur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* Outer Ring - Rotating */}
                <motion.g
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  style={{ originX: "200px", originY: "200px" }}
                >
                  <circle cx="200" cy="200" r="150" stroke="url(#growth-grad)" strokeWidth="2" fill="none" opacity="0.3" />

                  {/* Orbits */}
                  <circle cx="350" cy="200" r="4" fill="#ef4444" filter="url(#glow)" />
                  <circle cx="50" cy="200" r="4" fill="#8b5cf6" filter="url(#glow)" />
                </motion.g>

                {/* Inner Ring - Rotating Opposite */}
                <motion.g
                  animate={{ rotate: -360 }}
                  transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                  style={{ originX: "200px", originY: "200px" }}
                >
                  <circle cx="200" cy="200" r="120" stroke="url(#growth-grad)" strokeWidth="1.5" fill="none" opacity="0.2" strokeDasharray="10 5" />
                </motion.g>

                {/* Center Hub */}
                <circle cx="200" cy="200" r="40" fill="url(#growth-grad)" opacity="0.2" filter="url(#glow)" />
                <text x="200" y="200" textAnchor="middle" dominantBaseline="middle" fill="white" fontSize="14" fontWeight="600" style={{ fontFamily: 'Inter, sans-serif' }}>GROWTH</text>
                <text x="200" y="215" textAnchor="middle" dominantBaseline="middle" fill="white" fontSize="11" fontWeight="400" style={{ fontFamily: 'Inter, sans-serif' }} opacity="0.6">ENGINE</text>

                {/* Static Nodes */}
                {[
                  { l: 'SEO', x: 200, y: 80, d: 'Organic demand & intent capture', pos: 'top' },
                  { l: 'PPC', x: 320, y: 120, d: 'Scalable paid acquisition', pos: 'top' },
                  { l: 'CRO', x: 280, y: 280, d: 'Turning traffic into customers', pos: 'bottom' },
                  { l: 'CONVERT', x: 120, y: 280, d: 'Funnel & journey optimization', pos: 'bottom' },
                  { l: 'REVENUE', x: 80, y: 120, d: 'Measurable business growth', pos: 'top' },
                ].map((node, i) => (
                  <g
                    key={i}
                    transform={`translate(${node.x}, ${node.y})`}
                    className="group cursor-pointer"
                  >
                    <circle
                      r="30"
                      fill="#0A0A0F"
                      stroke="url(#growth-grad)"
                      strokeWidth="2"
                      filter="url(#glow)"
                      className="transition-transform duration-300 group-hover:scale-110"
                    />

                    <text
                      y="5"
                      textAnchor="middle"
                      fill="white"
                      fontSize="10"
                      fontWeight="600"
                      style={{ fontFamily: 'Inter, sans-serif' }}
                    >
                      {node.l}
                    </text>

                    {/* Tooltip */}
                    <g className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-out">
                      <g transform={node.pos === 'bottom' ? 'translate(0,62)' : 'translate(0,-62)'}>
                        <rect
                          x="-70"
                          y={node.pos === 'bottom' ? '0' : '-18'}
                          rx="10"
                          ry="10"
                          width="140"
                          height="32"
                          fill="#0B0B0F"
                          stroke="url(#growth-grad)"
                          strokeWidth="1"
                          filter="url(#glow)"
                        />
                        <text
                          x="0"
                          y={node.pos === 'bottom' ? '22' : '3'}
                          textAnchor="middle"
                          fill="#E5E7EB"
                          fontSize="10"
                          fontWeight="500"
                          style={{ fontFamily: 'Inter, sans-serif' }}
                        >
                          {node.d}
                        </text>
                      </g>
                    </g>
                  </g>
                ))}

                {/* Connecting Lines */}
                <line x1="200" y1="110" x2="200" y2="160" stroke="url(#growth-grad)" strokeWidth="1" opacity="0.3" />
                <line x1="290" y1="140" x2="240" y2="180" stroke="url(#growth-grad)" strokeWidth="1" opacity="0.3" />
                <line x1="260" y1="260" x2="220" y2="230" stroke="url(#growth-grad)" strokeWidth="1" opacity="0.3" />
                <line x1="140" y1="260" x2="180" y2="230" stroke="url(#growth-grad)" strokeWidth="1" opacity="0.3" />
                <line x1="110" y1="140" x2="160" y2="180" stroke="url(#growth-grad)" strokeWidth="1" opacity="0.3" />
              </svg>
            </div>
          </div>

          {/* RIGHT COLUMN (Now Left): Typography (Text) */}
          <div className="lg:col-span-7 order-1 lg:order-1 flex flex-col gap-6 text-left">

            {/* Trust Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-3"
            >
              <span className="px-4 py-1.5 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-mono uppercase tracking-widest font-medium">
                17+ Years | 1000+ Brands | 3.2x Avg ROI
              </span>
            </motion.div>

            {/* Shining Title */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-5xl md:text-7xl lg:text-[6rem] leading-[0.9] font-bold tracking-tighter text-white font-sans"
            >
              <div className="flex flex-col items-start gap-2">
                <span className="animate-custom-shine">
                  YOUR 360°
                </span>
                <span className="animate-custom-shine pl-0 lg:pl-[20%]">
                  GROWTH
                </span>
                <span className="animate-custom-shine">
                  AGENCY
                </span>
              </div>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-4 max-w-xl font-light text-lg md:text-xl leading-relaxed text-neutral-300"
            >
              Integrated growth across performance marketing, SEO, CRO, and revenue optimization — built to scale predictable, measurable results.
            </motion.p>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="mt-6 flex flex-wrap gap-4"
            >
              <button className="relative px-8 py-4 rounded-xl bg-red-600 text-white text-base font-semibold tracking-tight hover:scale-105 hover:bg-red-700 transition-all shadow-[0_0_30px_rgba(220,38,38,0.4)] flex items-center gap-2">
                Get Free Growth Audit <ArrowRight size={18} />
              </button>
              <button className="px-8 py-4 rounded-xl border border-white/20 text-white text-base font-medium hover:bg-white/5 hover:border-white/40 transition-all flex items-center gap-2">
                View Case Studies
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 0.6 }}
              className="mt-10 flex items-center gap-2 text-neutral-400 text-sm uppercase tracking-widest"
            >
              <span className="animate-bounce">↓</span>
              <span>How We Drive Growth</span>
            </motion.div>

          </div>

        </div>
      </div>
    </section>
  );
}