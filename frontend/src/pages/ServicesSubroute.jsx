import React, { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { NAV_LINKS } from "../data/navigation";
import { SERVICE_DETAILS } from "../data/service_details";
import { slugify } from "../utils/slugify";
import { ServiceDetail } from "./ServiceDetail";
import {
  TrendingUp, Search, Share2, Users,
  BarChart3, Layout, UserSearch, FlaskConical,
  FileText, Video, Globe, Palette,
  PenTool, Monitor, Code, Cpu, ChevronRight
} from "lucide-react";

const SERVICE_ICONS = {
  "performance marketing": TrendingUp,
  "seo & organic growth": Search,
  "social media marketing": Share2,
  "influencer marketing": Users,
  "conversion rate optimization": BarChart3,
  "landing pages & funnels": Layout,
  "buyer persona & journey mapping": UserSearch,
  "a/b testing & analytics": FlaskConical,
  "content marketing": FileText,
  "video & short-form content": Video,
  "digital pr & reputation management": Globe,
  "branding & visual identity": Palette,
  "ui/ux design": PenTool,
  "website & landing page design": Monitor,
  "web development": Code,
  "marketing automation & chatbots": Cpu
};

export function ServicesSubroute() {
  const { id } = useParams();

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  // Check if id matches one of the service category titles (e.g., 'growth-marketing')
  const categoryEntry = Object.entries(NAV_LINKS.SERVICES).find(
    ([key, section]) => slugify(section.title) === id,
  );

  if (categoryEntry) {
    const [key, section] = categoryEntry;
    return (
      <div className="pt-32 pb-20 px-4 min-h-screen container mx-auto">
        <Link
          to="/services"
          className="text-primary hover:underline mb-8 inline-block"
        >
          &larr; Back to Services
        </Link>

        <div className="max-w-4xl mx-auto text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            {section.title}
          </h1>
          <p className="text-xl text-muted-foreground">
            Explore our {section.title.toLowerCase()} capabilities —
            strategies, case studies and hands-on offerings created to drive
            measurable business outcomes.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {section.items.map((item) => {
            const serviceSlug = slugify(item);
            const serviceDetails = SERVICE_DETAILS[serviceSlug];

            return (
              <Link
                key={item}
                to={`/services/${slugify(item)}`}
                className="block bg-card p-8 rounded-3xl border border-border hover:shadow-2xl hover:border-primary/20 transition-all group flex flex-col h-full"
              >
                <div className="w-full aspect-video bg-primary/5 rounded-2xl mb-6 overflow-hidden flex items-center justify-center text-primary relative border border-primary/10 transition-colors group-hover:bg-primary/10">
                  {serviceDetails?.image ? (
                    <img
                      src={serviceDetails.image}
                      alt={item}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  ) : (() => {
                    const Icon = SERVICE_ICONS[item.toLowerCase().trim()] || SERVICE_ICONS[Object.keys(SERVICE_ICONS).find(k => item.toLowerCase().includes(k))] || Zap;
                    return <Icon size={48} strokeWidth={1} className="group-hover:scale-110 transition-transform duration-300" />;
                  })()}
                </div>
                <div className="flex-grow">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-bold text-2xl group-hover:text-primary transition-colors leading-tight">{item}</h3>
                    <ChevronRight size={20} className="text-primary opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    {serviceDetails?.description || `Elevate your digital presence with our expert ${item.toLowerCase()} solutions tailored for measurable growth.`}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    );
  }

  // Not a category — fall back to service detail
  return <ServiceDetail />;
}

export default ServicesSubroute;
