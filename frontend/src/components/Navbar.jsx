import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MagneticButton } from "./MagneticButton";
import { Sun, Moon, ArrowRight, Globe, Shield, Zap, Layout, BarChart, Users, Laptop, Smartphone, Search, MapPin, Database, Award } from "lucide-react";

import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuTrigger,
  NavigationMenuContent,
} from "@/components/ui/navigation-menu";

export function Navbar({ isDark, setIsDark }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);

    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }

    return () => window.removeEventListener("scroll", handleScroll);
  }, [isDark]);

  const triggerStyles = `
    group inline-flex h-10 w-max items-center justify-center rounded-lg bg-transparent px-3 py-2 text-sm font-medium transition-colors hover:bg-accent/50 focus:bg-accent/50 focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50
  `;

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none"
    >
      <div
        className={`pointer-events-auto flex items-center justify-between transition-all duration-300 rounded-2xl border ${isScrolled
          ? "bg-background/80 backdrop-blur-md shadow-lg border-border/50 py-2 px-6 w-full max-w-[90rem]"
          : "bg-background/50 backdrop-blur-sm border-transparent py-3 px-8 w-full max-w-[95rem]"
          }`}
      >
        {/* Logo */}
        <a href="/" className="relative z-20 flex items-center gap-2 group mr-8">
          <img
            src="/images/fab-logo.webp"
            alt="Fabulous Media"
            className="h-8 w-auto object-contain drop-shadow-sm dark:brightness-110"
          />
        </a>

        {/* Desktop Navigation */}
        <div className="hidden xl:flex items-center flex-1 justify-center">
          <NavigationMenu>
            <NavigationMenuList className="gap-1">

              {/* HOME */}
              <NavigationMenuItem>
                <a href="/" className={triggerStyles}>
                  Home
                </a>
              </NavigationMenuItem>

              {/* SERVICES */}
              <NavigationMenuItem>
                <NavigationMenuTrigger className={triggerStyles}>
                  Services
                </NavigationMenuTrigger>
                <NavigationMenuContent className="-left-1/3">
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="w-[1000px] p-8 bg-popover text-popover-foreground rounded-3xl shadow-2xl border border-border grid grid-cols-4 gap-8"
                  >
                    {/* Column 1 */}
                    <div className="space-y-4">
                      <h4 className="font-bold text-sm tracking-wider uppercase text-primary border-b border-border pb-2">Growth Marketing</h4>
                      <ul className="space-y-3">
                        {['Performance Marketing (PPC, Paid Ads)', 'SEO & Organic Growth', 'Social Media Marketing', 'Influencer Marketing'].map((item) => (
                          <li key={item}>
                            <a href="#" className="text-sm hover:text-primary transition-colors block leading-tight">{item}</a>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Column 2 */}
                    <div className="space-y-4">
                      <h4 className="font-bold text-sm tracking-wider uppercase text-primary border-b border-border pb-2">Conversion & CRO</h4>
                      <ul className="space-y-3">
                        {['Conversion Rate Optimization (CRO)', 'Landing Pages & Funnels', 'Buyer Persona & Journey Mapping', 'A/B Testing & Analytics'].map((item) => (
                          <li key={item}>
                            <a href="#" className="text-sm hover:text-primary transition-colors block leading-tight">{item}</a>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Column 3 */}
                    <div className="space-y-4">
                      <h4 className="font-bold text-sm tracking-wider uppercase text-primary border-b border-border pb-2">Content & Brand</h4>
                      <ul className="space-y-3">
                        {['Content Marketing', 'Video & Short-Form Content', 'Digital PR & Reputation Management', 'Branding & Visual Identity'].map((item) => (
                          <li key={item}>
                            <a href="#" className="text-sm hover:text-primary transition-colors block leading-tight">{item}</a>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Column 4 */}
                    <div className="space-y-4">
                      <h4 className="font-bold text-sm tracking-wider uppercase text-primary border-b border-border pb-2">UX & Technology</h4>
                      <ul className="space-y-3">
                        {['UI/UX Design', 'Website & Landing Page Design', 'Web Development', 'Marketing Automation & Chatbots'].map((item) => (
                          <li key={item}>
                            <a href="#" className="text-sm hover:text-primary transition-colors block leading-tight">{item}</a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              {/* SOLUTIONS */}
              <NavigationMenuItem>
                <NavigationMenuTrigger className={triggerStyles}>
                  Solutions
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="w-[300px] p-6 bg-popover text-popover-foreground rounded-3xl shadow-2xl border border-border"
                  >
                    <ul className="space-y-4">
                      {[
                        'Lead Generation for Businesses',
                        'E-commerce Growth',
                        'Startup Growth & Go-To-Market',
                        'B2B Demand Generation',
                        'Local Business Growth',
                        'Personal Brand Growth'
                      ].map((item) => (
                        <li key={item}>
                          <a href="#" className="text-sm font-medium hover:text-primary transition-colors block">{item}</a>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              {/* INDUSTRIES */}
              <NavigationMenuItem>
                <NavigationMenuTrigger className={triggerStyles}>
                  Industries
                </NavigationMenuTrigger>
                <NavigationMenuContent className="-left-1/2">
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="w-[600px] p-6 bg-popover text-popover-foreground rounded-3xl shadow-2xl border border-border"
                  >
                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-bold border-b border-border pb-2 mb-3 text-sm">Education</h4>
                        <ul className="space-y-2">
                          {['Gyan Vihar University', 'Mount Olympus School', 'NDIM'].map(i => <li key={i} className="text-xs text-muted-foreground hover:text-foreground cursor-pointer">{i}</li>)}
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-bold border-b border-border pb-2 mb-3 text-sm">Automobile</h4>
                        <ul className="space-y-2">
                          {['IPLTech Electric', 'Sukoon Solutions', 'Hydra Electric'].map(i => <li key={i} className="text-xs text-muted-foreground hover:text-foreground cursor-pointer">{i}</li>)}
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-bold border-b border-border pb-2 mb-3 text-sm">Health & Wellness</h4>
                        <ul className="space-y-2">
                          {['Health Upwardly Mobile', 'Wellpro', 'Kadji Care'].map(i => <li key={i} className="text-xs text-muted-foreground hover:text-foreground cursor-pointer">{i}</li>)}
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-bold border-b border-border pb-2 mb-3 text-sm">More</h4>
                        <ul className="space-y-2">
                          {['Dermatology', 'Jewellery', 'Business', 'Life Coach'].map(i => <li key={i} className="text-xs text-muted-foreground hover:text-foreground cursor-pointer">{i}</li>)}
                        </ul>
                      </div>
                    </div>
                    <div className="mt-6 pt-4 border-t border-border">
                      <a href="#" className="text-sm font-bold text-primary flex items-center gap-2 group">
                        View All Industries <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                      </a>
                    </div>
                  </motion.div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              {/* CASE STUDIES */}
              <NavigationMenuItem>
                <NavigationMenuTrigger className={triggerStyles}>
                  Case Studies
                </NavigationMenuTrigger>
                <NavigationMenuContent className="right-0 left-auto">
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="w-[350px] p-6 bg-popover text-popover-foreground rounded-3xl shadow-2xl border border-border"
                  >
                    <ul className="space-y-4">
                      {[
                        'By Industry',
                        'By Service (SEO, PPC, CRO)',
                        'By Outcome (10x Growth, ROI)'
                      ].map((item) => (
                        <li key={item}>
                          <a href="#" className="text-sm font-medium hover:text-primary transition-colors block">{item}</a>
                        </li>
                      ))}
                      <li>
                        <a href="#" className="text-sm font-bold text-amber-500 hover:text-amber-600 transition-colors flex items-center gap-2">
                          <Award size={16} /> Featured Case Studies
                        </a>
                      </li>
                    </ul>
                  </motion.div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              {/* RESOURCES */}
              <NavigationMenuItem>
                <NavigationMenuTrigger className={triggerStyles}>
                  Resources
                </NavigationMenuTrigger>
                <NavigationMenuContent className="right-0 left-auto">
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="w-[300px] p-6 bg-popover text-popover-foreground rounded-3xl shadow-2xl border border-border"
                  >
                    <ul className="space-y-4">
                      {[
                        'Blogs & Insights',
                        'Growth Playbooks',
                        'Free Tools / Audits',
                        'Webinars & Reports'
                      ].map((item) => (
                        <li key={item}>
                          <a href="#" className="text-sm font-medium hover:text-primary transition-colors block">{item}</a>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              {/* ABOUT */}
              <NavigationMenuItem>
                <NavigationMenuTrigger className={triggerStyles}>
                  About
                </NavigationMenuTrigger>
                <NavigationMenuContent className="right-0 left-auto">
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="w-[300px] p-6 bg-popover text-popover-foreground rounded-3xl shadow-2xl border border-border"
                  >
                    <ul className="space-y-4">
                      {[
                        'About Us',
                        'Careers',
                        'Contact',
                        'Media & Features'
                      ].map((item) => (
                        <li key={item}>
                          <a href="#" className="text-sm font-medium hover:text-primary transition-colors block">{item}</a>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </NavigationMenuContent>
              </NavigationMenuItem>

            </NavigationMenuList>
          </NavigationMenu>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-3 ml-4">
          {/* Dark Mode Toggle */}
          <button
            onClick={() => setIsDark(!isDark)}
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <a href="#" className="hidden sm:block text-sm font-medium text-muted-foreground hover:text-foreground transition-colors mr-2">
            Talk to an Expert
          </a>

          <MagneticButton>
            <a href="#audit" className="px-5 py-2.5 rounded-xl bg-red-600 text-white border border-red-500 font-bold text-xs sm:text-sm shadow-sm hover:bg-red-700 hover:shadow-md hover:-translate-y-0.5 transition-all active:scale-95 whitespace-nowrap flex items-center gap-2">
              <Zap size={16} className="fill-current" /> Get Growth Audit
            </a>
          </MagneticButton>

          {/* Mobile Toggle */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="xl:hidden relative z-50 p-2"
          >
            <div className="w-6 h-5 flex flex-col justify-between">
              <span className={`w-full h-0.5 bg-foreground rounded-full transition-all ${isMenuOpen ? "rotate-45 translate-y-2" : ""}`} />
              <span className={`w-full h-0.5 bg-foreground rounded-full transition-all ${isMenuOpen ? "opacity-0" : ""}`} />
              <span className={`w-full h-0.5 bg-foreground rounded-full transition-all ${isMenuOpen ? "-rotate-45 -translate-y-2.5" : ""}`} />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 top-24 z-40 mx-4 rounded-3xl bg-background/95 backdrop-blur-xl border border-border xl:hidden flex flex-col p-6 overflow-y-auto shadow-2xl h-[calc(100vh-8rem)]"
          >
            <nav className="flex flex-col gap-6">
              {['Home', 'Services', 'Solutions', 'Industries', 'Case Studies', 'Resources', 'About'].map((item, i) => (
                <motion.a
                  key={item}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  href="#"
                  className="text-xl sm:text-2xl font-bold flex items-center justify-between group"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item}
                  <ArrowRight className="opacity-0 -translate-x-4 group-hover:translate-x-0 group-hover:opacity-100 transition-all text-primary" />
                </motion.a>
              ))}
            </nav>
            <div className="mt-auto pt-8 border-t border-border flex flex-col gap-4">
              <button className="w-full py-4 text-center font-bold bg-red-600 hover:bg-red-700 text-white rounded-xl transition-colors">
                Get Free Growth Audit
              </button>
              <button className="w-full py-4 text-center font-bold border border-border rounded-xl">
                Talk to an Expert
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}