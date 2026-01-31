import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { NAV_LINKS } from "../data/navigation";
import { SOLUTION_DETAILS } from "../data/solution_details";
import { slugify } from "../utils/slugify";
import { ArrowRight, CheckCircle } from "lucide-react";

export function Solutions() {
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
            Business Solutions
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed">
            Tailored strategies for every business model. From startups to
            enterprises, we deliver growth solutions that fit your unique needs.
          </p>
        </motion.div>
      </div>

      {/* SOLUTIONS GRID */}
      <div className="py-20 px-6 container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {NAV_LINKS.SOLUTIONS.items.map((item, index) => {
            const slug = slugify(item);
            const solution = SOLUTION_DETAILS[slug];

            return (
              <motion.div
                key={item}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <Link to={`/solutions/${slug}`} className="block h-full">
                  <div className="space-y-4 h-full flex flex-col bg-card rounded-2xl border border-border p-8 hover:border-primary/50 hover:shadow-lg transition-all">
                    {/* Solution Image */}
                    <div className="w-full h-80 aspect-video bg-muted rounded-xl overflow-hidden group-hover:shadow-md transition-shadow relative">
                      {solution?.image ? (
                        <img
                          src={solution.image}
                          alt={item}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                          {item}
                        </div>
                      )}
                    </div>

                    {/* Title and Description */}
                    <div className="flex-grow">
                      <h2 className="text-2xl md:text-3xl font-bold mb-3 group-hover:text-primary transition-colors">
                        {item}
                      </h2>
                      <p className="text-muted-foreground mb-4">
                        Comprehensive growth strategy tailored to drive results
                        for {item.toLowerCase()}.
                      </p>

                      {/* Key Benefits */}
                      <ul className="space-y-2 text-sm">
                        <li className="flex items-start gap-2 text-muted-foreground">
                          <CheckCircle
                            size={16}
                            className="text-primary flex-shrink-0 mt-0.5"
                          />
                          <span>Custom strategy development</span>
                        </li>
                        <li className="flex items-start gap-2 text-muted-foreground">
                          <CheckCircle
                            size={16}
                            className="text-primary flex-shrink-0 mt-0.5"
                          />
                          <span>Measurable ROI tracking</span>
                        </li>
                        <li className="flex items-start gap-2 text-muted-foreground">
                          <CheckCircle
                            size={16}
                            className="text-primary flex-shrink-0 mt-0.5"
                          />
                          <span>Dedicated expert team</span>
                        </li>
                      </ul>
                    </div>

                    {/* CTA */}
                    <div className="flex items-center gap-2 text-primary font-bold text-sm group-hover:gap-3 transition-all mt-4">
                      Learn More
                      <ArrowRight size={16} />
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* CTA SECTION */}
      <div className="py-20 px-6 container mx-auto text-center border-t border-border/50">
        <h2 className="text-3xl font-bold mb-6">
          Not sure which solution fits your needs?
        </h2>
        <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
          Get a free consultation with our growth strategists. We'll analyze
          your business and recommend the best path forward.
        </p>
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-xl font-bold hover:bg-primary/90 transition-transform hover:-translate-y-1"
        >
          Get Free Strategy Call <ArrowRight size={20} />
        </Link>
      </div>
    </div >
  );
}
