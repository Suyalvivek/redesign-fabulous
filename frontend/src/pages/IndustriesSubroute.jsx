import React, { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { NAV_LINKS } from "../data/navigation";
import { slugify } from "../utils/slugify";
import { IndustryCategory } from "./IndustryCategory";
import { getIndustryCoverImage, getIndustryProjectImage } from "../utils/industryImages";
import {
  GraduationCap, Car, HeartPulse, Gem, Sparkles, Building2, Users, ChevronRight, Zap
} from 'lucide-react';

const INDUSTRY_ICONS = {
  Education: GraduationCap,
  Automobile: Car,
  Health_Wellness: HeartPulse,
  Jewellery: Gem,
  Dermatology: Sparkles,
  Business: Building2,
  Life_Coach: Users
};

export function IndustriesSubroute() {
  const { category } = useParams();

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [category]);

  // Check if category matches one of the industry categories
  const categoryEntry = Object.entries(NAV_LINKS.INDUSTRIES.categories).find(
    ([key, items]) => slugify(key) === category,
  );

  if (categoryEntry) {
    const [categoryKey, items] = categoryEntry;
    const displayName = categoryKey.replace("_", " & ");

    // Get dynamic images

    return (
      <div className="pt-32 pb-20 px-4 min-h-screen container mx-auto">
        <Link
          to="/industries"
          className="text-primary hover:underline mb-8 inline-block"
        >
          &larr; Back to Industries
        </Link>

        <div className="max-w-4xl mx-auto text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            {displayName}
          </h1>
          <p className="text-xl text-muted-foreground">
            Tailored growth strategies and proven case studies for companies
            in the {displayName.toLowerCase()} sector. Discover how we've
            helped industry leaders scale and innovate.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map((item) => {
            const itemSlug = slugify(item);
            const projectImage = getIndustryProjectImage(category, itemSlug);
            return (
              <Link
                key={item}
                to={`/industries/${slugify(category)}/${itemSlug}`}
                className="block bg-card p-8 rounded-3xl border border-border hover:shadow-2xl hover:border-primary/20 transition-all group flex flex-col h-full"
              >
                <div className="w-full aspect-video bg-primary/5 rounded-2xl mb-6 overflow-hidden flex items-center justify-center text-primary relative border border-primary/10 transition-colors group-hover:bg-primary/10">
                  {projectImage ? (
                    <img
                      src={projectImage}
                      alt={item}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  ) : (() => {
                    const Icon = INDUSTRY_ICONS[categoryKey] || Building2;
                    return <Icon size={48} strokeWidth={1} className="group-hover:scale-110 transition-transform duration-300" />;
                  })()}
                </div>
                <div className="flex-grow">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-bold text-2xl group-hover:text-primary transition-colors leading-tight">{item}</h3>
                    <ChevronRight size={20} className="text-primary opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    A comprehensive look at our specialized {displayName.toLowerCase()} strategy and the measurable impact delivered for {item}.
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    );
  }

  // Not a category — fall back to industry category detail
  return <IndustryCategory />;
}

export default IndustriesSubroute;
