// Clients Marquee Component
import React, { useRef} from 'react';
import { motion, useInView} from 'framer-motion';


export function ClientsMarquee() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true });

  const clients = [
    { name: "Apollo", src: "/images/clients/appolo.webp" },
    { name: "Asian Paints", src: "/images/clients/ASIANPAINTS.webp" },
    { name: "HCL", src: "/images/clients/HCL.webp" },
    { name: "Jewelsify", src: "/images/clients/Jewelsify.webp" },
    { name: "Murugappa", src: "/images/clients/MURUGAPPA.webp" },
    { name: "TATA", src: "/images/clients/TATA.webp" },
    { name: "WakeUpLife", src: "/images/clients/WAKEUPLIFE.webp" },
  ];

  return (
    <section ref={containerRef} className="py-20 border-y border-gray-200 dark:border-border overflow-hidden relative">
      <div className="absolute inset-0 bg-gradient-to-b 
                      from-primary/10 via-transparent to-primary/10 
                      dark:from-primary/15 dark:to-primary/15" />

      <div className="container mx-auto px-6 md:px-12 mb-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center"
        >
          <p className="text-muted-foreground text-sm tracking-[0.3em] uppercase">
            Trusted by <span className="text-primary font-semibold">500+</span> brands worldwide
          </p>
        </motion.div>
      </div>

      <div className="relative">
        <motion.div initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}} className="space-y-8">
          <div className="flex animate-marquee">
            {[...clients, ...clients].map((client, index) => (
              <div
                key={`${client.name}-${index}`}
                className="flex-shrink-0 px-10 md:px-14 flex items-center group"
              >
                <img
                  src={client.src}
                  alt={client.name}
                  className="h-10 md:h-14 object-contain opacity-70 
                             group-hover:opacity-100 transition-all duration-300 
                             grayscale group-hover:grayscale-0 dark:opacity-60 dark:group-hover:opacity-100"
                />
                <span className="ml-10 md:ml-14 w-2 h-2 rounded-full bg-primary/30" />
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
