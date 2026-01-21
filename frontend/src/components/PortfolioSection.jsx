import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { RevealText } from "./RevealText";
import { MagneticButton } from "./MagneticButton";
import { ArrowRight } from "lucide-react";

const projects = [
  {
    title: "Apollo Hospital",
    category: "Healthcare Marketing",
    image: "/images/modern-hospital-healthcare-brand-launch-campaign.jpg",
    year: "2023"
  },
  {
    title: "IPLTech Electric",
    category: "Web Development & SEO",
    image: "/images/electric-technology-industrial-company-website.jpg",
    year: "2024"
  },
  {
    title: "The Grand Jabalpur",
    category: "Hospitality Marketing",
    image: "/images/luxury-hotel-grand-ballroom-elegant-interior.jpg",
    year: "2023"
  },
  {
    title: "AJA Events",
    category: "Travel & Events",
    image: "/images/adventure-travel-exotic-destinations-photography.jpg",
    year: "2022"
  },
];

export function PortfolioSection() {
  const targetRef = useRef(null);
  const scrollContainerRef = useRef(null);
  const trackRef = useRef(null);
  
  // scrollYProgress tracks the 300vh vertical distance
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  // Map vertical scroll to horizontal movement
  // -65% is calculated to ensure the "View All" card lands perfectly
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-65%"]);

  const swipe = (direction) => {
    if (!scrollContainerRef.current) return;

    const scrollAmount = direction === "left" ? -400 : 400;

    scrollContainerRef.current.scrollBy({
      left: scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <section 
      id="work" 
      ref={targetRef} 
      // This height defines the "Scroll Lock" duration. 
      // 300vh is tighter than 400vh, reducing perceived "dead space"
      className="relative h-[220vh] bg-background dark:bg-black transition-colors duration-500"
    >
      {/* The Sticky Container is the "Lock". 
        It stays fixed at the top of the viewport until the 300vh parent is scrolled past.
      */}
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        
        {/* Section Header - Stays inside the sticky container */}
        <div className="container mx-auto px-6 md:px-12 mb-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-6"
          >
            <div className="max-w-4xl">
              <span className="text-xs font-black tracking-[0.4em] uppercase text-primary dark:text-red-500 mb-3 block">
                Selected Work
              </span>
              <RevealText className="text-4xl md:text-6xl font-black tracking-tighter text-foreground dark:text-white">
                Fabulously delivered brilliance
              </RevealText>
            </div>
          </motion.div>
        </div>

        <div className="absolute right-6 md:right-12 top-1/2 -translate-y-1/2 z-20 flex flex-col gap-4">
          <button
            onClick={() => swipe("left")}
            className="w-12 h-12 rounded-full border border-border dark:border-white/20 
                       bg-background dark:bg-black flex items-center justify-center
                       hover:bg-primary group transition-all"
          >
            <ArrowRight className="w-5 h-5 rotate-180 text-foreground dark:text-white group-hover:text-white" />
          </button>

          <button
            onClick={() => swipe("right")}
            className="w-12 h-12 rounded-full border border-border dark:border-white/20 
                       bg-background dark:bg-black flex items-center justify-center
                       hover:bg-primary group transition-all"
          >
            <ArrowRight className="w-5 h-5 text-foreground dark:text-white group-hover:text-white" />
          </button>
        </div>

        {/* The Horizontal Content Track */}
        <div
          ref={scrollContainerRef}
          className="flex items-center overflow-x-auto overscroll-x-contain no-scrollbar"
        >
          <motion.div
            ref={trackRef}
            style={{ x }}
            className="flex gap-6 px-6 md:px-12"
          >
            {projects.map((project, index) => (
              <ProjectCard key={index} project={project} />
            ))}
            
            {/* End CTA Card */}
            <div className="flex flex-col justify-center items-center min-w-[300px] md:min-w-[400px] h-[400px] md:h-[500px]">
               <MagneticButton>
                  <a href="#all-work" className="group flex flex-col items-center gap-6">
                    <div className="w-24 h-24 rounded-full border border-border dark:border-white/10 flex items-center justify-center group-hover:bg-primary transition-all duration-500 shadow-xl">
                      <ArrowRight className="w-10 h-10 text-foreground dark:text-white group-hover:text-white transition-colors" />
                    </div>
                    <span className="text-foreground dark:text-white font-black tracking-widest text-sm uppercase">View All Projects</span>
                  </a>
               </MagneticButton>
            </div>
          </motion.div>
        </div>

        {/* Scroll Legend - Helps anchor the bottom space */}
        <div className="absolute bottom-12 left-0 right-0 px-6 md:px-12 flex justify-between items-center">
            <div className="flex items-center gap-4">
                <div className="w-12 h-[1px] bg-primary" />
                <span className="text-[10px] font-black tracking-[0.2em] text-muted-foreground uppercase">Scroll to Pan</span>
            </div>
            <div className="hidden md:flex gap-8 text-[10px] font-black tracking-[0.2em] text-muted-foreground uppercase">
                <span>Projects 01 — 04</span>
                <span>Fabulous Media®</span>
            </div>
        </div>
      </div>
      {/* Founder Section */}
      <div className="relative z-10 pt-24 pb-12 bg-background dark:bg-black transition-colors duration-500">
        <div className="container mx-auto px-6 md:px-12 grid md:grid-cols-2 gap-16 items-center">

          {/* Left – Founder Image */}
          <div className="relative">
            <img
              src="/images/founder.webp"
              alt="Founder - Fabulous Media"
              className="w-full max-w-xl rounded-3xl shadow-2xl border border-border dark:border-white/10"
            />
          </div>

          {/* Right – Founder Content */}
          <div className="max-w-xl">
            <h3 className="text-4xl md:text-5xl font-black tracking-tight text-foreground dark:text-white mb-6">
              Growth Maestro
            </h3>

            <div className="border-l-4 border-primary pl-6 space-y-6 text-muted-foreground dark:text-slate-300">
              <p className="text-lg leading-relaxed">
                Seasoned Startup Mentor / Investor, Business Growth Maestro, and
                Digital Evangelist since 2005.
              </p>

              <p className="text-lg leading-relaxed">
                Helping startups, e‑commerce, and internet ventures harness
                business growth platforms, marketing, digital, and tech to
                ensure sustainable and rapid growth.
              </p>

              <div className="inline-block bg-black dark:bg-white text-white dark:text-black px-5 py-2 font-semibold tracking-wide">
                Love to meet founders, entrepreneurs & innovators.
              </div>

              {/* Founder Video */}
              <div className="relative w-full aspect-video rounded-2xl overflow-hidden mt-8
                              border border-border dark:border-white/10
                              shadow-2xl">
                <iframe
                  src="https://www.youtube.com/embed/XfgXz_1kMUs?autoplay=1&mute=1&loop=1&playlist=XfgXz_1kMUs&controls=0&modestbranding=1&playsinline=1&rel=0"
                  title="Growth Maestro Video"
                  className="absolute inset-0 w-full h-full"
                  frameBorder="0"
                  allow="autoplay; encrypted-media; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>

            {/* CTA + Social */}
            <div className="flex items-center gap-6 mt-10">
              <button className="px-8 py-3 rounded-full bg-primary text-white font-bold tracking-wide hover:bg-red-700 transition">
                NS TRANSFORM 2025
              </button>

              <div className="flex gap-4">
                <span className="w-10 h-10 rounded-full bg-secondary dark:bg-white/10 flex items-center justify-center">
                  f
                </span>
                <span className="w-10 h-10 rounded-full bg-secondary dark:bg-white/10 flex items-center justify-center">
                  x
                </span>
                <span className="w-10 h-10 rounded-full bg-secondary dark:bg-white/10 flex items-center justify-center">
                  in
                </span>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project }) {
  return (
    <div className="group relative h-[400px] w-[300px] md:h-[500px] md:w-[450px] flex-shrink-0 overflow-hidden rounded-2xl bg-card dark:bg-zinc-900 border border-border dark:border-white/5 transition-all duration-500">
      <img
        src={project.image}
        alt={project.title}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/20 to-transparent opacity-80" />
      <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-10 text-white">
        <span className="text-[10px] font-black tracking-[0.4em] uppercase text-primary mb-2">
          {project.category}
        </span>
        <h3 className="text-2xl md:text-4xl font-black tracking-tighter leading-none mb-4">
          {project.title}
        </h3>
        <div className="opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-500">
           <button className="px-6 py-2 rounded-full bg-foreground text-background text-[10px] font-black tracking-widest uppercase">
              Caselet
           </button>
        </div>
      </div>
    </div>
  );
}