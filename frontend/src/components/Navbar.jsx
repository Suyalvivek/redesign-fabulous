import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { MagneticButton } from "./MagneticButton";
import { Sun, Moon, ArrowRight, Zap, Award } from "lucide-react";
import { NAV_LINKS } from "../data/navigation";
import { slugify } from "../utils/slugify";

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
        <Link to="/" className="relative z-20 flex items-center gap-2 group mr-8">
          <img
            src="/images/fab-logo.webp"
            alt="Fabulous Media"
            className="h-8 w-auto object-contain drop-shadow-sm dark:brightness-110"
          />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden xl:flex items-center flex-1 justify-center">
          <NavigationMenu>
            <NavigationMenuList className="gap-1">

              {/* HOME */}
              <NavigationMenuItem>
                <Link to="/" className={triggerStyles}>
                  Home
                </Link>
              </NavigationMenuItem>

              {/* SERVICES */}
              <NavigationMenuItem>
                <NavigationMenuTrigger className={triggerStyles}>
                  <Link to="/services">Services</Link>
                </NavigationMenuTrigger>
                <NavigationMenuContent className="-left-1/3">
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="w-[1000px] p-8 bg-popover text-popover-foreground rounded-3xl shadow-2xl border border-border grid grid-cols-4 gap-8"
                  >
                    {Object.entries(NAV_LINKS.SERVICES).map(([key, section]) => (
                      <div key={key} className="space-y-4">
                        <Link to={`/services/${slugify(section.title)}`} className="block group/image overflow-hidden rounded-xl">
                          <img
                            src={section.image}
                            alt={section.title}
                            className="w-full h-32 object-cover transition-transform duration-500 group-hover/image:scale-105"
                          />
                        </Link>
                        <h4 className="font-bold text-sm tracking-wider uppercase text-primary border-b border-border pb-2">
                          <Link to={`/services/${slugify(section.title)}`}>
                            {section.title}
                          </Link>
                        </h4>
                        <ul className="space-y-3">
                          {section.items.map((item) => (
                            <li key={item}>
                              <Link
                                to={`/services/${slugify(item)}`}
                                className="text-sm hover:text-primary transition-colors block leading-tight"
                              >
                                {item}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </motion.div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              {/* SOLUTIONS */}
              <NavigationMenuItem>
                <NavigationMenuTrigger className={triggerStyles}>
                  <Link to="/solutions">Solutions</Link>
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="w-[500px] p-6 bg-popover text-popover-foreground rounded-3xl shadow-2xl border border-border flex gap-6"
                  >
                    <div className="w-1/3">
                      <img
                        src={NAV_LINKS.SOLUTIONS.image}
                        alt="Solutions"
                        className="w-full h-full object-cover rounded-xl"
                      />
                    </div>
                    <ul className="space-y-4 flex-1">
                      {NAV_LINKS.SOLUTIONS.items.map((item) => (
                        <li key={item}>
                          <Link
                            to={`/solutions/${slugify(item)}`}
                            className="text-sm font-medium hover:text-primary transition-colors block"
                          >
                            {item}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              {/* INDUSTRIES */}
              <NavigationMenuItem>
                <NavigationMenuTrigger className={triggerStyles}>
                  <Link to="/industries">Industries</Link>
                </NavigationMenuTrigger>
                <NavigationMenuContent className="-left-1/2">
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="w-[800px] p-6 bg-popover text-popover-foreground rounded-3xl shadow-2xl border border-border"
                  >
                    <div className="flex gap-8">
                      <div className="w-1/3">
                        <img
                          src={NAV_LINKS.INDUSTRIES.image}
                          alt="Industries"
                          className="w-full h-64 object-cover rounded-xl mb-4"
                        />
                        <h3 className="font-bold text-lg mb-2">Industries We Serve</h3>
                        <p className="text-sm text-muted-foreground">Tailored strategies for every sector.</p>
                      </div>
                      <div className="flex-1 grid grid-cols-2 gap-6">
                        {Object.entries(NAV_LINKS.INDUSTRIES.categories).map(([category, items]) => (
                          <div key={category}>
                            <h4 className="font-bold border-b border-border pb-2 mb-3 text-sm">
                              <Link to={`/industries/${slugify(category)}`} className="hover:text-primary transition-colors">
                                {category.replace('_', ' & ')}
                              </Link>
                            </h4>
                            <ul className="space-y-2">
                              {items.map((item) => (
                                <li key={item} className="text-xs text-muted-foreground hover:text-foreground cursor-pointer">
                                  <Link to={`/industries/${slugify(category)}/${slugify(item)}`}>{item}</Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="mt-6 pt-4 border-t border-border">
                      <Link to="/industries" className="text-sm font-bold text-primary flex items-center gap-2 group">
                        View All Industries <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </div>
                  </motion.div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              {/* CASE STUDIES */}
              <NavigationMenuItem>
                <Link to="/case-studies" className={triggerStyles}>
                  Case Studies
                </Link>
              </NavigationMenuItem>

              {/* RESOURCES */}
              <NavigationMenuItem>
                <NavigationMenuTrigger className={triggerStyles}>
                  <Link to="/resources">Resources</Link>
                </NavigationMenuTrigger>
                <NavigationMenuContent className="right-0 left-auto">
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="w-[300px] p-6 bg-popover text-popover-foreground rounded-3xl shadow-2xl border border-border"
                  >
                    <ul className="space-y-4">
                      {NAV_LINKS.RESOURCES.map((item) => (
                        <li key={item.title}>
                          <Link to={`/resources/${item.path}`} className="text-sm font-medium hover:text-primary transition-colors block">
                            {item.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              {/* ABOUT */}
              <NavigationMenuItem>
                <NavigationMenuTrigger className={triggerStyles}>
                  <Link to="/about">About</Link>
                </NavigationMenuTrigger>
                <NavigationMenuContent className="right-0 left-auto">
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="w-[300px] p-6 bg-popover text-popover-foreground rounded-3xl shadow-2xl border border-border"
                  >
                    <ul className="space-y-4">
                      {NAV_LINKS.ABOUT.map((item) => (
                        <li key={item}>
                          <Link to={`/${slugify(item)}`} className="text-sm font-medium hover:text-primary transition-colors block">
                            {item}
                          </Link>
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

          <MagneticButton>
            <Link
              to="/contact"
              className="hidden sm:block text-sm font-medium text-muted-foreground hover:text-foreground transition-colors mr-2 cursor-pointer relative z-50 pointer-events-auto"
            >
              Talk to an Expert
            </Link>
          </MagneticButton>

          <MagneticButton>
            <Link to="/contact" className="px-5 py-2.5 rounded-xl bg-red-600 text-white border border-red-500 font-bold text-xs sm:text-sm shadow-sm hover:bg-red-700 hover:shadow-md hover:-translate-y-0.5 transition-all active:scale-95 whitespace-nowrap flex items-center gap-2">
              <Zap size={16} className="fill-current" /> Get Growth Audit
            </Link>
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
                <Link
                  key={item}
                  to={item === 'Home' ? '/' : `/${slugify(item)}`}
                  className="text-xl sm:text-2xl font-bold flex items-center justify-between group"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <motion.span
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    {item}
                  </motion.span>
                  <ArrowRight className="opacity-0 -translate-x-4 group-hover:translate-x-0 group-hover:opacity-100 transition-all text-primary" />
                </Link>
              ))}
            </nav>
            <div className="mt-auto pt-8 border-t border-border flex flex-col gap-4">
              <Link
                to="/contact"
                onClick={() => setIsMenuOpen(false)}
                className="w-full py-4 text-center font-bold bg-red-600 hover:bg-red-700 text-white rounded-xl transition-colors block"
              >
                Get Free Growth Audit
              </Link>
              <Link
                to="/contact"
                onClick={() => setIsMenuOpen(false)}
                className="w-full py-4 text-center font-bold border border-border rounded-xl block"
              >
                Talk to an Expert
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}