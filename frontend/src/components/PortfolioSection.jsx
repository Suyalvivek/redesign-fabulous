import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ArrowRight, ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";

const projects = [
  {
    title: "HYDRA ELECTRIC",
    category: "Automobile",
    image: "/images/hydra.webp",
    id: "hydra-electric",
    categorySlug: "automobile"
  },
  {
    title: "IPL TECH",
    category: "Automobile",
    image: "/images/portfolio/IPLTECH.jpg",
    id: "ipltech-electric",
    categorySlug: "automobile"
  },
  {
    title: "ALEVO DENTAL",
    category: "Healthcare",
    image: "/images/portfolio/ALEVO-DENTAL.jpg",
    id: "alevo-dental",
    categorySlug: "dentist"
  },
  {
    title: "HUM",
    category: "Healthcare",
    image: "/images/portfolio/HUM.jpg",
    id: "health-upwardly-mobile",
    categorySlug: "health-wellness"
  },
  {
    title: "DERMA MIRACLE",
    category: "Wellness",
    image: "/images/portfolio/DERMAMIRACLE.jpg",
    id: "derma-miracle",
    categorySlug: "dermatology"
  },
  {
    title: "APPOLO HOSPITALS",
    category: "Technology",
    image: "/images/portfolio/APPOLO.jpg",
    id: "appolo-hospitals",
    categorySlug: "health-wellness"
  },
  {
    title: "ARTSY",
    category: "Design",
    image: "/images/portfolio/artsy.png",
    id: "artsy",
    categorySlug: "design"
  },
  {
    title: "CASIO",
    category: "Electronics",
    image: "/images/portfolio/CASIO.jpg",
    id: "casio",
    categorySlug: "electronics"
  },
  {
    title: "CHIMES",
    category: "Media",
    image: "/images/portfolio/CHIMES.jpg",
    id: "chimes",
    categorySlug: "media"
  },
  {
    title: "DOUGHLICIOUS",
    category: "Food & Beverage",
    image: "/images/portfolio/doughlicious.jpg",
    id: "doughlicious",
    categorySlug: "bakery"
  },
  {
    title: "FNP",
    category: "Gifting",
    image: "/images/portfolio/FNP.png",
    id: "fnp",
    categorySlug: "gifting"
  },
  {
    title: "GAV",
    category: "Business",
    image: "/images/portfolio/gav.jpg",
    id: "gav",
    categorySlug: "business"
  },
  {
    title: "NB CONSTRUCTIONS",
    category: "Real Estate",
    image: "/images/portfolio/NBCONSTRUCTIONS.jpg",
    id: "nb-constructions",
    categorySlug: "real-estate"
  },
  {
    title: "RIIM",
    category: "Education",
    image: "/images/portfolio/RIIM.png",
    id: "riim",
    categorySlug: "education"
  }
];

export function PortfolioSection() {
  const [showAll, setShowAll] = useState(false);

  // Show first 6 initially, or all if showAll is true
  const visibleProjects = showAll ? projects : projects.slice(0, 6);

  return (
    <section id="work" className="py-24 bg-background transition-colors duration-300">
      <div className="container mx-auto px-6 md:px-12">

        {/* Header */}
        <div className="mb-12 flex flex-col gap-2">
          <h3 className="text-sm font-bold text-muted-foreground uppercase tracking-wide">
            Curious about our work?
          </h3>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground">
            Recent projects
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {visibleProjects.map((project, index) => (
              <motion.div
                key={index}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="group"
              >
                <Link
                  to={project.id ? `/industries/${project.categorySlug}/${project.id}` : "#"}
                  className="flex flex-col gap-4 cursor-pointer"
                >
                  {/* Card Image Container */}
                  <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-muted border border-border shadow-lg group-hover:shadow-red-500/10 transition-all duration-500">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />

                    {/* Overlay with Arrow Icon */}
                    <div className="absolute top-4 right-4 z-10 transition-transform duration-300 group-hover:scale-110">
                      <div className="w-10 h-10 rounded-full bg-background/50 backdrop-blur-md border border-border flex items-center justify-center group-hover:bg-red-600 group-hover:border-red-600 transition-colors duration-300 shadow-xl">
                        <ArrowUpRight className="w-5 h-5 text-foreground group-hover:text-white" />
                      </div>
                    </div>

                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
                  </div>

                  {/* Text Below */}
                  <div className="flex flex-col gap-1 px-1">
                    <h3 className="text-xl font-bold text-foreground group-hover:text-red-500 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
                      {project.category}
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* View All Button */}
        <div className="mt-16 flex justify-center">
          <button
            onClick={() => setShowAll(!showAll)}
            className="flex items-center gap-3 px-8 py-4 rounded-full border border-border hover:bg-red-600 hover:border-red-600 hover:text-white transition-all duration-300 group bg-background"
          >
            <span className="text-sm font-bold uppercase tracking-widest text-foreground group-hover:text-white">
              {showAll ? "Show Less" : "View All Projects"}
            </span>
            {showAll ? (
              <ChevronDown className="w-4 h-4 text-foreground group-hover:text-white rotate-180 transition-transform" />
            ) : (
              <ArrowRight className="w-4 h-4 text-foreground group-hover:text-white" />
            )}
          </button>
        </div>

      </div>
    </section>
  );
}