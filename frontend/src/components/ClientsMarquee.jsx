import React from 'react';
import { motion, useAnimation } from 'framer-motion';

const clients = [
  { name: 'TATA', logo: '/images/clients/tata.png', alt: 'TATA Group' },
  { name: 'HCL', logo: '/images/clients/HCL.png', alt: 'HCL Technologies' },
  { name: 'Asian Paints', logo: '/images/clients/ASIANPAINTS.webp', alt: 'Asian Paints' },
  { name: 'Apollo', logo: '/images/clients/appolo.png', alt: 'Apollo Hospitals' },
  { name: 'Murugappa', logo: '/images/clients/MURUGAPPA.webp', alt: 'Murugappa Group' },
  { name: 'Wakefit', logo: '/images/clients/WAKEUPLIFE.webp', alt: 'Wakefit' },
  { name: 'Jewelsify', logo: '/images/clients/Jewelsify.webp', alt: 'Jewelsify' },
  { name: 'Book Pal', logo: '/images/clients/bookpal.png', alt: 'Book Pal' },
  { name: 'Sethi', logo: '/images/clients/sethi.png', alt: 'Sethi' },
  { name: 'Radcliffe', logo: '/images/clients/radcliffe.webp', alt: 'Radcliffe' },



];

const HorizontalMarqueeRow = ({ items, direction = 'left', speed = 30, className }) => {
  const controls = useAnimation();

  React.useEffect(() => {
    controls.start({
      x: direction === 'left' ? '-50%' : '0%',
      transition: {
        duration: speed,
        repeat: Infinity,
        ease: "linear",
        repeatType: "loop"
      }
    });
  }, [controls, direction, speed]);

  return (
    <div className={`relative flex overflow-hidden w-full ${className}`}>
      <motion.div
        initial={{ x: direction === 'left' ? '0%' : '-50%' }}
        animate={controls}
        onHoverStart={() => controls.stop()}
        onHoverEnd={() =>
          controls.start({
            x: direction === 'left' ? '-50%' : '0%',
            transition: {
              duration: speed,
              repeat: Infinity,
              ease: "linear",
              repeatType: "loop"
            }
          })
        }
        transition={{
          duration: speed,
          repeat: Infinity,
          ease: "linear",
          repeatType: "loop"
        }}
        className="flex items-center gap-12 md:gap-16 flex-shrink-0 py-6 px-4"
      >
        {[...items, ...items, ...items, ...items, ...items, ...items].map((client, idx) => (
          <div
            key={idx}
            className="flex items-center justify-center
                       h-24 w-24 md:h-28 md:w-28
                       rounded-xl
                       bg-white dark:bg-white/5
                       border border-border
                       transition-all duration-300
                       hover:scale-105 hover:border-red-500/40"
          >
            <img
              src={client.logo}
              alt={client.alt}
              className="h-12 w-12 md:h-16 md:w-16 object-contain"
            />
          </div>
        ))}
      </motion.div>
    </div>
  );
};

export function ClientsMarquee() {
  const row1 = clients.slice(0, 3);
  const row2 = clients.slice(3, 6);
  const row3 = clients.slice(6);

  return (
    <section className="bg-background border-t border-b border-border">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[400px]">

          {/* Left Panel: Static Text */}
          <div className="lg:col-span-4 p-12 lg:p-16 flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-border bg-card/10">
            <h2 className="text-3xl md:text-3xl font-bold leading-tight tracking-tight text-foreground">
              Trusted by our customers & partners
            </h2>
            <p className="mt-4 text-muted-foreground">
              Empowering brands with digital excellence and data-driven growth strategies.
            </p>
          </div>

          {/* Right Panel: Marquee Rows */}
          <div className="lg:col-span-8 flex flex-col">
            {/* Row 1 */}
            <div className="flex-1 border-b border-border flex items-center bg-background">
              <HorizontalMarqueeRow items={row1} speed={40} direction="left" />
            </div>

            {/* Row 2 */}
            <div className="flex-1 border-b border-border flex items-center bg-background/50">
              <HorizontalMarqueeRow items={row2} speed={35} direction="right" />
            </div>

            {/* Row 3 */}
            <div className="flex-1 flex items-center bg-background">
              <HorizontalMarqueeRow items={row3} speed={45} direction="left" />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
