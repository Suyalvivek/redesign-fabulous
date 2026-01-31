import React, { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { SERVICE_DETAILS } from "../data/service_details";
import {
  ArrowRight,
  Search,
  FileText,
  Lightbulb,
  Settings,
  Activity,
  Rocket,
  SearchCode,
  Layout,
  Gauge,
  BarChart3,
  RefreshCw,
  Target,
  PenTool,
  ShieldCheck,
  TrendingUp,
  Globe,
  Users,
  MessageSquare,
  Award,
  Zap,
  Smartphone,
  Map,
  UserCheck,
  Camera,
  Sparkles,
  Grid
} from "lucide-react";

// Map icon strings to components
const IconMap = {
  Search,
  FileText,
  Lightbulb,
  Settings,
  Activity,
  Rocket,
  SearchCode,
  Layout,
  Gauge,
  BarChart3,
  RefreshCw,
  Target,
  PenTool,
  ShieldCheck,
  TrendingUp,
  Globe,
  Users,
  MessageSquare,
  Award,
  Zap,
  Smartphone,
  Map,
  UserCheck,
  Camera,
  Sparkles,
  Grid
};

export function ServiceDetail() {
  const { id } = useParams();
  const service = SERVICE_DETAILS[id];

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!service) {
    return (
      <div className="pt-32 pb-20 px-4 min-h-screen container mx-auto text-center">
        <h1 className="text-4xl font-bold mb-6">Service Not Found</h1>
        <Link to="/services" className="text-primary hover:underline">
          &larr; Back to Services
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      {/* HERO SECTION */}
      <div className="pt-40 pb-24 px-6 container mx-auto text-center">
        <Link
          to="/services"
          className="text-primary hover:underline mb-12 font-medium inline-flex items-center gap-2"
        >
          &larr; Back to Services
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto mb-16"
        >
          <h1 className="text-5xl md:text-8xl font-black mb-8 text-foreground leading-tight tracking-tight">
            {service.title}
          </h1>

          <p className="text-xl md:text-3xl text-muted-foreground leading-relaxed font-medium">
            {service.description}
          </p>
        </motion.div>

        {/* Hero Illustration / Icon */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="w-full max-w-6xl mx-auto h-[400px] md:h-[650px] relative rounded-[3rem] overflow-hidden shadow-2xl group bg-primary/5 flex items-center justify-center p-12 border border-primary/10 mb-16"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-50" />
          {service.image ? (
            <img
              src={service.image}
              alt={service.title}
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
            />
          ) : (() => {
            const IconComponent = IconMap[service.icon];
            return IconComponent ? (
              <div className="relative z-10 text-primary opacity-30 group-hover:opacity-50 transition-all duration-500 transform group-hover:scale-110">
                <IconComponent size={240} strokeWidth={0.5} />
              </div>
            ) : (
              <div className="relative z-10 text-muted-foreground text-xl font-medium">
                {service.title}
              </div>
            );
          })()}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-10 py-5 rounded-2xl font-bold text-xl hover:bg-primary/90 transition-all hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-1"
          >
            Get Expert Strategy <ArrowRight size={24} />
          </Link>
        </motion.div>
      </div>

      {/* KEY FEATURES */}
      {service.features && (
        <div className="py-20 px-4 container mx-auto border-t border-border/50">
          <h2 className="text-4xl font-bold mb-12 text-center">
            Key Features & Benefits
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {service.features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card rounded-xl p-6 border border-border hover:border-primary/50 transition-colors"
              >
                <div className="flex items-start gap-4">
                  <div className="w-3 h-3 rounded-full bg-primary mt-1.5 shrink-0" />
                  <span className="text-lg font-medium leading-relaxed">
                    {feature}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* CORE PILLARS */}
      {service.pillars && (
        <div className="py-24 px-4 container mx-auto bg-background/50 border-y border-border/50 relative overflow-hidden">
          {/* Decorative background Elements */}
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[100px] pointer-events-none" />

          <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center relative z-10">
            The Core Pillars
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto relative z-10">
            {service.pillars.map((pillar, index) => {
              const IconComponent = pillar.icon ? IconMap[pillar.icon] : null;

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group bg-card hover:bg-card/80 p-8 rounded-3xl border border-border hover:border-primary/30 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/5 flex flex-col items-center text-center"
                >
                  <div className="mb-8 relative">
                    <div className="w-24 h-24 rounded-2xl bg-primary/10 flex items-center justify-center text-primary transition-transform group-hover:scale-110 group-hover:rotate-3 duration-500">
                      {IconComponent ? (
                        <IconComponent size={40} strokeWidth={1.5} />
                      ) : (
                        <div className="text-xs uppercase font-bold text-muted-foreground">Pillar</div>
                      )}
                    </div>
                    {/* Decorative ring */}
                    <div className="absolute -inset-2 border border-primary/10 rounded-2xl group-hover:scale-110 transition-transform duration-500 opacity-0 group-hover:opacity-100" />
                  </div>

                  <h3 className="text-2xl font-bold mb-4 group-hover:text-primary transition-colors duration-300">
                    {pillar.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed text-lg">
                    {pillar.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      )}

      {/* PROCESS TIMELINE */}
      {service.process && (
        <div className="py-24 px-4 container mx-auto bg-secondary/5">
          <h2 className="text-4xl font-bold mb-20 text-center">The Process</h2>
          <div className="max-w-5xl mx-auto">
            {service.process.map((item, index) => {
              const IconComponent = item.icon ? IconMap[item.icon] : null;

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex gap-6 md:gap-12 mb-20 last:mb-0 relative"
                >
                  {/* Timeline Sidebar with Icon */}
                  <div className="flex flex-col items-center">
                    <div className="relative group">
                      {/* Step Number Circle */}
                      <div className="w-14 h-14 rounded-full bg-primary text-white flex items-center justify-center font-bold text-lg shrink-0 z-10 shadow-lg shadow-primary/20 transition-transform group-hover:scale-110 duration-300">
                        {index + 1}
                      </div>

                      {/* Growing Line */}
                      {index < service.process.length - 1 && (
                        <div className="absolute top-14 left-1/2 -translate-x-1/2 w-0.5 h-48 bg-gradient-to-b from-primary via-primary/20 to-transparent" />
                      )}
                    </div>
                  </div>

                  {/* Icon & Content Container */}
                  <div className="flex-grow grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    {/* Content */}
                    <div className="lg:col-span-7">
                      <div className="flex items-center gap-4 mb-4">
                        {IconComponent && (
                          <div className="lg:hidden w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                            <IconComponent size={20} />
                          </div>
                        )}
                        <h3 className="text-2xl md:text-3xl font-bold">{item.step}</h3>
                      </div>
                      <p className="text-muted-foreground text-lg leading-relaxed max-w-2xl">
                        {item.description}
                      </p>
                    </div>

                    {/* Desktop Icon/Illustration Container */}
                    <div className="hidden lg:flex lg:col-span-3 items-center justify-center">
                      {IconComponent ? (
                        <div className="w-32 h-32 rounded-full bg-white dark:bg-card border border-border shadow-xl flex items-center justify-center text-primary relative overflow-hidden group">
                          <div className="absolute inset-0 bg-primary/5 group-hover:bg-primary/10 transition-colors" />
                          <IconComponent size={48} className="relative z-10 transition-transform group-hover:scale-110 duration-500" />
                          {/* Decorative sparks/elements like in the image */}
                          <div className="absolute top-4 right-4 w-2 h-2 rounded-full bg-primary/40 animate-pulse" />
                          <div className="absolute bottom-6 left-5 w-1.5 h-1.5 rounded-full bg-primary/30" />
                        </div>
                      ) : (
                        <div className="w-32 h-24 bg-muted rounded-xl flex items-center justify-center text-muted-foreground">
                          Step image
                        </div>
                      )}
                    </div>

                    {/* Placeholder for the "Step image" label from original code */}
                    <div className="hidden lg:block lg:col-span-2 text-right">
                      <span className="text-xs uppercase tracking-widest text-muted-foreground/40 font-bold">Step {index + 1}</span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      )}

      {/* CTA SECTION */}
      <div className="py-20 px-4 container mx-auto text-center border-t border-border/50 bg-secondary/5">
        <h2 className="text-3xl font-bold mb-6">
          Ready to transform your strategy?
        </h2>
        <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
          Get a personalized consultation with our experts. We'll analyze your
          needs and create a custom plan.
        </p>
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-xl font-bold hover:bg-primary/90 transition-transform hover:-translate-y-1"
        >
          Schedule a Free Consultation <ArrowRight size={20} />
        </Link>
      </div>
    </div>
  );
}
