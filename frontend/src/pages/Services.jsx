import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { NAV_LINKS } from "../data/navigation";

import { slugify } from "../utils/slugify";
import { ArrowRight } from "lucide-react";

export function Services() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      {/* HERO SECTION */}
      <div className="pt-40 pb-20 px-6 container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-3xl"
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Our Services
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed">
            Comprehensive growth strategies across four core disciplines. From
            paid media to brand building, we deliver measurable results.
          </p>
        </motion.div>
      </div>

      {/* SERVICE CATEGORIES GRID */}
      <div className="py-20 px-6 container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {Object.entries(NAV_LINKS.SERVICES).map(
            ([category, section], index) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative h-full"
              >
                <Link
                  to={`/services/${slugify(section.title)}`}
                  className="block h-full bg-card rounded-3xl border border-border/50 overflow-hidden hover:shadow-2xl hover:border-primary/30 transition-all duration-500 hover:-translate-y-2"
                >
                  <div className="flex flex-col h-full">
                    {/* Category Image */}
                    <div className="w-full h-72 bg-muted relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent z-10 opacity-60" />
                      {section.image ? (
                        <img
                          src={section.image}
                          alt={section.title}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                          Category image
                        </div>
                      )}
                    </div>

                    {/* Category Title and Description */}
                    <div className="p-8 flex flex-col flex-grow relative z-20 -mt-12">
                      <div className="bg-card p-6 rounded-2xl shadow-lg border border-border/50 flex-grow flex flex-col">
                        <h2 className="text-3xl font-bold mb-4 group-hover:text-primary transition-colors">
                          {section.title}
                        </h2>
                        <p className="text-muted-foreground mb-6 line-clamp-2">
                          {section.items.length} specialized services to drive
                          growth in this area.
                        </p>

                        {/* Service Items */}
                        <ul className="space-y-3 mb-6 flex-grow">
                          {section.items.slice(0, 3).map((item) => (
                            <li
                              key={item}
                              className="text-sm text-muted-foreground flex items-center gap-3"
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0"></span>
                              {item}
                            </li>
                          ))}
                          {section.items.length > 3 && (
                            <li className="text-sm font-bold text-primary pl-4">
                              + {section.items.length - 3} more services
                            </li>
                          )}
                        </ul>

                        {/* CTA */}
                        <div className="flex items-center gap-2 text-primary font-bold text-sm group-hover:gap-4 transition-all mt-auto uppercase tracking-wider">
                          Explore Category
                          <ArrowRight size={16} />
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ),
          )}
        </div>
      </div>


    </div>
  );
}
