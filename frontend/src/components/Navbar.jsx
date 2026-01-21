import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MagneticButton } from "./MagneticButton";
import { Sun, Moon } from "lucide-react"; // Recommended for professional icons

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
      setIsScrolled(window.scrollY > 50);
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
  relative bg-transparent px-0 py-2
  inline-flex items-center gap-2
  text-sm font-semibold tracking-wide transition-colors duration-300
  text-primary dark:text-red-400
  hover:text-primary dark:hover:text-red-400
  data-[state=open]:text-primary dark:data-[state=open]:text-red-400
  after:absolute after:left-0 after:-bottom-1
  after:h-[2px] after:w-[calc(100%-1.25rem)]
  after:bg-gradient-to-r after:from-primary after:to-red-800
  after:scale-x-0 after:origin-left
  after:transition-transform after:duration-300
  data-[state=open]:after:scale-x-100
  !bg-transparent hover:!bg-transparent
  data-[state=open]:!bg-transparent
  focus:!bg-transparent
`;

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-white/50 dark:bg-black/45 backdrop-blur-2xl\
       shadow-lg dark:shadow-none\
       border-b border-white/30 dark:border-white/10\
       supports-[backdrop-filter]:bg-white/45\
       supports-[backdrop-filter]:dark:bg-black/40"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      {/* Top Accent */}
      <div className="h-1 bg-gradient-to-r from-red-700 via-red-600 to-red-800" />

      {/* Glass Grain Overlay */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.08),transparent_40%)]
                dark:bg-[radial-gradient(circle_at_30%_20%,rgba(255,0,0,0.05),transparent_45%)]" />

      <nav className="container mx-auto px-4 lg:px-8 py-3 flex items-center justify-between">
        {/* Logo - Image-based for branding */}
        <a href="/" className="relative z-10 shrink-0 flex items-center gap-2">
          <img
            src="/images/fab-logo.webp"
            alt="Fabulous Media"
            className="h-8 w-auto object-contain
           drop-shadow-sm dark:brightness-110"
          />
        </a>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-10">
          <NavigationMenu>
            <NavigationMenuList className="flex gap-10">
              
              {/* 1. DIGITAL SERVICE HUB (HOME) */}
              <NavigationMenuItem>
                <NavigationMenuTrigger className={triggerStyles}>
                  HOME
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="w-screen max-w-screen-xl
bg-white/50 dark:bg-black/45
backdrop-blur-2xl
supports-[backdrop-filter]:bg-white/45
supports-[backdrop-filter]:dark:bg-black/40
border border-border dark:border-white/10
rounded-2xl shadow-2xl overflow-hidden p-12"
                  >
                    <div className="grid grid-cols-4 gap-14">
                      {/* Column 1 */}
                      <div>
                        <h4 className="font-bold mb-4 text-foreground dark:text-white uppercase tracking-widest text-xs">Presence – India</h4>
                        <ul className="space-y-2 text-sm">
                          <li className="group relative cursor-pointer text-muted-foreground dark:text-slate-400 transition-colors duration-300 hover:text-primary dark:hover:text-red-500">
                            <span className="relative inline-block">
                              Gurgaon
                              <span className="absolute left-0 -bottom-0.5 h-[2px] w-full bg-gradient-to-r from-primary to-red-800 scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />
                            </span>
                          </li>
                          <li className="group relative cursor-pointer text-muted-foreground dark:text-slate-400 transition-colors duration-300 hover:text-primary dark:hover:text-red-500">
                            <span className="relative inline-block">
                              Delhi
                              <span className="absolute left-0 -bottom-0.5 h-[2px] w-full bg-gradient-to-r from-primary to-red-800 scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />
                            </span>
                          </li>
                          <li className="group relative cursor-pointer text-muted-foreground dark:text-slate-400 transition-colors duration-300 hover:text-primary dark:hover:text-red-500">
                            <span className="relative inline-block">
                              Jaipur
                              <span className="absolute left-0 -bottom-0.5 h-[2px] w-full bg-gradient-to-r from-primary to-red-800 scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />
                            </span>
                          </li>
                          <li className="group relative cursor-pointer text-muted-foreground dark:text-slate-400 transition-colors duration-300 hover:text-primary dark:hover:text-red-500">
                            <span className="relative inline-block">
                              Mumbai
                              <span className="absolute left-0 -bottom-0.5 h-[2px] w-full bg-gradient-to-r from-primary to-red-800 scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />
                            </span>
                          </li>
                          <li className="group relative cursor-pointer text-muted-foreground dark:text-slate-400 transition-colors duration-300 hover:text-primary dark:hover:text-red-500">
                            <span className="relative inline-block">
                              Bangalore
                              <span className="absolute left-0 -bottom-0.5 h-[2px] w-full bg-gradient-to-r from-primary to-red-800 scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />
                            </span>
                          </li>
                        </ul>
                        <h4 className="font-bold mt-8 mb-4 text-foreground dark:text-white uppercase tracking-widest text-xs">Presence – Global</h4>
                        <ul className="space-y-2 text-sm">
                          <li className="group relative cursor-pointer text-muted-foreground dark:text-slate-400 transition-colors duration-300 hover:text-primary dark:hover:text-red-500">
                            <span className="relative inline-block">
                              USA
                              <span className="absolute left-0 -bottom-0.5 h-[2px] w-full bg-gradient-to-r from-primary to-red-800 scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />
                            </span>
                          </li>
                        </ul>
                      </div>
                      {/* Column 2 */}
                      <div>
                        <h4 className="font-bold mb-4 text-foreground dark:text-white uppercase tracking-widest text-xs">Digital Agency Services</h4>
                        <ul className="space-y-2 text-sm">
                          <li className="group relative cursor-pointer text-muted-foreground dark:text-slate-400 transition-colors duration-300 hover:text-primary dark:hover:text-red-500">
                            <span className="relative inline-block">
                              Integrated Digital Marketing
                              <span className="absolute left-0 -bottom-0.5 h-[2px] w-full bg-gradient-to-r from-primary to-red-800 scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />
                            </span>
                          </li>
                          <li className="group relative cursor-pointer text-muted-foreground dark:text-slate-400 transition-colors duration-300 hover:text-primary dark:hover:text-red-500">
                            <span className="relative inline-block">
                              SEO Service
                              <span className="absolute left-0 -bottom-0.5 h-[2px] w-full bg-gradient-to-r from-primary to-red-800 scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />
                            </span>
                          </li>
                          <li className="group relative cursor-pointer text-muted-foreground dark:text-slate-400 transition-colors duration-300 hover:text-primary dark:hover:text-red-500">
                            <span className="relative inline-block">
                              Social Media Marketing Service
                              <span className="absolute left-0 -bottom-0.5 h-[2px] w-full bg-gradient-to-r from-primary to-red-800 scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />
                            </span>
                          </li>
                          <li className="group relative cursor-pointer text-muted-foreground dark:text-slate-400 transition-colors duration-300 hover:text-primary dark:hover:text-red-500">
                            <span className="relative inline-block">
                              Facebook Marketing Service
                              <span className="absolute left-0 -bottom-0.5 h-[2px] w-full bg-gradient-to-r from-primary to-red-800 scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />
                            </span>
                          </li>
                          <li className="group relative cursor-pointer text-muted-foreground dark:text-slate-400 transition-colors duration-300 hover:text-primary dark:hover:text-red-500">
                            <span className="relative inline-block">
                              Digital Marketing Agency
                              <span className="absolute left-0 -bottom-0.5 h-[2px] w-full bg-gradient-to-r from-primary to-red-800 scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />
                            </span>
                          </li>
                          <li className="group relative cursor-pointer text-muted-foreground dark:text-slate-400 transition-colors duration-300 hover:text-primary dark:hover:text-red-500">
                            <span className="relative inline-block">
                              PPC & Paid Ads Service
                              <span className="absolute left-0 -bottom-0.5 h-[2px] w-full bg-gradient-to-r from-primary to-red-800 scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />
                            </span>
                          </li>
                          <li className="group relative cursor-pointer text-muted-foreground dark:text-slate-400 transition-colors duration-300 hover:text-primary dark:hover:text-red-500">
                            <span className="relative inline-block">
                              Digital Marketing Planning
                              <span className="absolute left-0 -bottom-0.5 h-[2px] w-full bg-gradient-to-r from-primary to-red-800 scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />
                            </span>
                          </li>
                          <li className="group relative cursor-pointer text-muted-foreground dark:text-slate-400 transition-colors duration-300 hover:text-primary dark:hover:text-red-500">
                            <span className="relative inline-block">
                              Content Marketing Service
                              <span className="absolute left-0 -bottom-0.5 h-[2px] w-full bg-gradient-to-r from-primary to-red-800 scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />
                            </span>
                          </li>
                        </ul>
                      </div>
                      {/* Column 3 */}
                      <div>
                        <h4 className="font-bold mb-4 text-foreground dark:text-white uppercase tracking-widest text-xs">About Us</h4>
                        <ul className="space-y-2 text-sm">
                          <li className="group relative cursor-pointer text-muted-foreground dark:text-slate-400 transition-colors duration-300 hover:text-primary dark:hover:text-red-500">
                            <span className="relative inline-block">
                              Careers
                              <span className="absolute left-0 -bottom-0.5 h-[2px] w-full bg-gradient-to-r from-primary to-red-800 scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />
                            </span>
                          </li>
                          <li className="group relative cursor-pointer text-muted-foreground dark:text-slate-400 transition-colors duration-300 hover:text-primary dark:hover:text-red-500">
                            <span className="relative inline-block">
                              Contact Us
                              <span className="absolute left-0 -bottom-0.5 h-[2px] w-full bg-gradient-to-r from-primary to-red-800 scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />
                            </span>
                          </li>
                        </ul>
                      </div>
                      {/* Column 4 – Image */}
                      <div className="relative rounded-xl overflow-hidden bg-muted dark:bg-slate-900">>
                        <img src="/images/Branding.webp" alt="Fabulous Media Growth" className="absolute inset-0 w-full h-full object-cover opacity-80 dark:opacity-100" />
                        <div className="absolute inset-0 bg-black/40" />
                        <div className="relative z-10 h-full flex flex-col justify-end p-6 text-white">
                          <h5 className="text-lg font-bold">Award-Winning Digital Agency</h5>
                          <p className="text-xs opacity-90 mt-2">Driving growth across India & globally.</p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              {/* 2. REVENUE MARKETING & CRO */}
              <NavigationMenuItem>
                <NavigationMenuTrigger className={triggerStyles}>
                  REVENUE MARKETING & CRO
                </NavigationMenuTrigger>
                <NavigationMenuContent className="data-[state=open]:animate-none data-[state=closed]:animate-none">
                  <div className="w-[1100px]
bg-white/50 dark:bg-black/45
backdrop-blur-2xl
supports-[backdrop-filter]:bg-white/45
supports-[backdrop-filter]:dark:bg-black/40
border border-border dark:border-white/10
rounded-2xl shadow-2xl overflow-hidden p-10 grid grid-cols-4 gap-10">
                    <div>
                      <h4 className="font-bold mb-4 text-slate-900 dark:text-white text-xs uppercase tracking-widest">Marketing Automation</h4>
                      <ul className="space-y-2 text-sm">
                        <li className="group relative cursor-pointer text-muted-foreground dark:text-slate-400 transition-colors duration-300 hover:text-primary dark:hover:text-red-500">
                          <span className="relative inline-block">
                            Drip Marketing
                            <span className="absolute left-0 -bottom-0.5 h-[2px] w-full bg-gradient-to-r from-primary to-red-800 scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" /> 
                          </span>
                        </li>
                        <li className="group relative cursor-pointer text-muted-foreground dark:text-slate-400 transition-colors duration-300 hover:text-primary dark:hover:text-red-500">
                          <span className="relative inline-block">
                            Live Chat for Business
                            <span className="absolute left-0 -bottom-0.5 h-[2px] w-full bg-gradient-to-r from-primary to-red-800 scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" /> 
                          </span>
                        </li>
                        <li className="group relative cursor-pointer text-muted-foreground dark:text-slate-400 transition-colors duration-300 hover:text-primary dark:hover:text-red-500">
                          <span className="relative inline-block">
                            Chatbots for Business
                            <span className="absolute left-0 -bottom-0.5 h-[2px] w-full bg-gradient-to-r from-primary to-red-800 scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" /> 
                          </span>
                        </li>
                      </ul>
                        <h4 className="font-bold mt-8 mb-4 text-foreground dark:text-white text-xs uppercase tracking-widest">Inbound Marketing</h4>
                      <ul className="space-y-2 text-sm">
                        <li className="group relative cursor-pointer text-muted-foreground dark:text-slate-400 transition-colors duration-300 hover:text-primary dark:hover:text-red-500">
                          <span className="relative inline-block">
                            Content Marketing
                            <span className="absolute left-0 -bottom-0.5 h-[2px] w-full bg-gradient-to-r from-primary to-red-800 scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" /> 
                          </span>
                        </li>
                        <li className="group relative cursor-pointer text-muted-foreground dark:text-slate-400 transition-colors duration-300 hover:text-primary dark:hover:text-red-500">
                          <span className="relative inline-block">
                            Email Marketing
                            <span className="absolute left-0 -bottom-0.5 h-[2px] w-full bg-gradient-to-r from-primary to-red-800 scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" /> 
                          </span>
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-bold mb-4 text-foreground dark:text-white text-xs uppercase tracking-widest">CRO</h4>
                      <ul className="space-y-2 text-sm">
                        <li className="group relative cursor-pointer text-muted-foreground dark:text-slate-400 transition-colors duration-300 hover:text-primary dark:hover:text-red-500">
                          <span className="relative inline-block">
                            Landing Pages & Funnels
                            <span className="absolute left-0 -bottom-0.5 h-[2px] w-full bg-gradient-to-r from-primary to-red-800 scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" /> 
                          </span>
                        </li>
                        <li className="group relative cursor-pointer text-muted-foreground dark:text-slate-400 transition-colors duration-300 hover:text-primary dark:hover:text-red-500">
                          <span className="relative inline-block">
                            Buyer Persona
                            <span className="absolute left-0 -bottom-0.5 h-[2px] w-full bg-gradient-to-r from-primary to-red-800 scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" /> 
                          </span>
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-bold mb-4 text-foreground dark:text-white text-xs uppercase tracking-widest">B2B Marketing</h4>
                      <ul className="space-y-2 text-sm">
                        <li className="group relative cursor-pointer text-muted-foreground dark:text-slate-400 transition-colors duration-300 hover:text-primary dark:hover:text-red-500">
                          <span className="relative inline-block">
                            Entrepreneur
                            <span className="absolute left-0 -bottom-0.5 h-[2px] w-full bg-gradient-to-r from-primary to-red-800 scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" /> 
                          </span>
                        </li>
                      </ul>
                    </div>
                    <div className="relative rounded-xl overflow-hidden bg-muted dark:bg-slate-900">>
                      <img src="/images/CRO.webp" alt="Revenue Growth" className="absolute inset-0 w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-black/40" />
                      <div className="relative z-10 h-full flex flex-col justify-end p-6 text-white">
                        <h5 className="text-lg font-bold">Revenue Growth</h5>
                        <p className="text-xs opacity-90 mt-2">Automation & CRO strategies that convert.</p>
                      </div>
                    </div>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              {/* 3. UX & INTERACTIVE */}
              <NavigationMenuItem>
                <NavigationMenuTrigger className={triggerStyles}>
                  UX & INTERACTIVE
                </NavigationMenuTrigger>
                <NavigationMenuContent className="data-[state=open]:animate-none data-[state=closed]:animate-none">
                  <div className="w-[1000px]
bg-white/50 dark:bg-black/45
backdrop-blur-2xl
supports-[backdrop-filter]:bg-white/45
supports-[backdrop-filter]:dark:bg-black/40
border border-border dark:border-white/10
rounded-2xl shadow-2xl overflow-hidden p-10 grid grid-cols-5 gap-10">
                    <div>
                        <h4 className="font-bold mb-4 text-foreground dark:text-white text-xs uppercase tracking-widest">Website Design</h4>
                      <ul className="space-y-2 text-sm">
                        <li className="group relative cursor-pointer text-muted-foreground dark:text-slate-400 transition-colors duration-300 hover:text-primary dark:hover:text-red-500">
                          <span className="relative inline-block">
                            Website Redesign
                            <span className="absolute left-0 -bottom-0.5 h-[2px] w-full bg-gradient-to-r from-primary to-red-800 scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" /> 
                          </span>
                        </li>
                        <li className="group relative cursor-pointer text-muted-foreground dark:text-slate-400 transition-colors duration-300 hover:text-primary dark:hover:text-red-500">
                          <span className="relative inline-block">
                            Landing Page
                            <span className="absolute left-0 -bottom-0.5 h-[2px] w-full bg-gradient-to-r from-primary to-red-800 scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" /> 
                          </span>
                        </li>
                        <li className="group relative cursor-pointer text-muted-foreground dark:text-slate-400 transition-colors duration-300 hover:text-primary dark:hover:text-red-500">
                          <span className="relative inline-block">
                            Microsites
                            <span className="absolute left-0 -bottom-0.5 h-[2px] w-full bg-gradient-to-r from-primary to-red-800 scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" /> 
                          </span>
                        </li>
                        <li className="group relative cursor-pointer text-muted-foreground dark:text-slate-400 transition-colors duration-300 hover:text-primary dark:hover:text-red-500">
                          <span className="relative inline-block">
                            Ecommerce Website
                            <span className="absolute left-0 -bottom-0.5 h-[2px] w-full bg-gradient-to-r from-primary to-red-800 scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" /> 
                          </span>
                        </li>
                      </ul>
                        <h4 className="font-bold mt-8 mb-4 text-foreground dark:text-white text-xs uppercase tracking-widest">UI & UX</h4>
                      <ul className="space-y-2 text-sm">
                        <li className="group relative cursor-pointer text-muted-foreground dark:text-slate-400 transition-colors duration-300 hover:text-primary dark:hover:text-red-500">
                          <span className="relative inline-block">
                            Website Design
                            <span className="absolute left-0 -bottom-0.5 h-[2px] w-full bg-gradient-to-r from-primary to-red-800 scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" /> 
                          </span>
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-bold mb-4 text-foreground dark:text-white text-xs uppercase tracking-widest">Web Services</h4>
                      <ul className="space-y-2 text-sm">
                        <li className="group relative cursor-pointer text-muted-foreground dark:text-slate-400 transition-colors duration-300 hover:text-primary dark:hover:text-red-500">
                          <span className="relative inline-block">
                            Hosting
                            <span className="absolute left-0 -bottom-0.5 h-[2px] w-full bg-gradient-to-r from-primary to-red-800 scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" /> 
                          </span>
                        </li>
                        <li className="group relative cursor-pointer text-muted-foreground dark:text-slate-400 transition-colors duration-300 hover:text-primary dark:hover:text-red-500">
                          <span className="relative inline-block">
                            Domain
                            <span className="absolute left-0 -bottom-0.5 h-[2px] w-full bg-gradient-to-r from-primary to-red-800 scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" /> 
                          </span>
                        </li>
                        <li className="group relative cursor-pointer text-muted-foreground dark:text-slate-400 transition-colors duration-300 hover:text-primary dark:hover:text-red-500">
                          <span className="relative inline-block">
                            G-Suite
                            <span className="absolute left-0 -bottom-0.5 h-[2px] w-full bg-gradient-to-r from-primary to-red-800 scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" /> 
                          </span>
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-bold mb-4 text-foreground dark:text-white text-xs uppercase tracking-widest">Branding</h4>
                      <ul className="space-y-2 text-sm">
                        <li className="group relative cursor-pointer text-muted-foreground dark:text-slate-400 transition-colors duration-300 hover:text-primary dark:hover:text-red-500">
                          <span className="relative inline-block">
                            Logo
                            <span className="absolute left-0 -bottom-0.5 h-[2px] w-full bg-gradient-to-r from-primary to-red-800 scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" /> 
                          </span>
                        </li>
                        <li className="group relative cursor-pointer text-muted-foreground dark:text-slate-400 transition-colors duration-300 hover:text-primary dark:hover:text-red-500">
                          <span className="relative inline-block">
                            Print Design
                            <span className="absolute left-0 -bottom-0.5 h-[2px] w-full bg-gradient-to-r from-primary to-red-800 scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" /> 
                          </span>
                        </li>
                      </ul>
                    </div>
                    <div /> {/* Spacer */}
                    <div className="relative rounded-xl overflow-hidden bg-muted dark:bg-slate-900">>
                      <img src="/images/Hub.webp" alt="UX" className="absolute inset-0 w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-black/40" />
                      <div className="relative z-10 h-full flex flex-col justify-end p-6 text-white">
                        <h5 className="text-lg font-bold">Experiences</h5>
                        <p className="text-xs opacity-90 mt-2">Websites & digital infrastructure.</p>
                      </div>
                    </div>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              {/* 4. INDUSTRIES & CASELETS */}
              <NavigationMenuItem>
                <NavigationMenuTrigger className={triggerStyles}>
                  INDUSTRIES & CASELETS
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className="w-screen max-w-screen-xl
bg-white/50 dark:bg-black/45
backdrop-blur-2xl
supports-[backdrop-filter]:bg-white/45
supports-[backdrop-filter]:dark:bg-black/40
border border-slate-200 dark:border-white/10
rounded-2xl shadow-2xl overflow-hidden p-12 grid grid-cols-4 gap-14">
                    <div className="space-y-8">
                      <div>
                        <h4 className="font-bold mb-3 text-foreground dark:text-white text-xs uppercase">Education Marketing</h4>
                        <ul className="space-y-2 text-sm">
                          <li className="group relative cursor-pointer text-muted-foreground dark:text-slate-400 transition-colors duration-300 hover:text-primary dark:hover:text-red-500">
                            <span className="relative inline-block">
                              Small Business
                              <span className="absolute left-0 -bottom-0.5 h-[2px] w-full bg-gradient-to-r from-primary to-red-800 scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />
                            </span>
                          </li>
                          <li className="group relative cursor-pointer text-muted-foreground dark:text-slate-400 transition-colors duration-300 hover:text-primary dark:hover:text-red-500">
                            <span className="relative inline-block">
                              Email Marketing
                              <span className="absolute left-0 -bottom-0.5 h-[2px] w-full bg-gradient-to-r from-primary to-red-800 scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />
                            </span>
                          </li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-bold mb-3 text-foreground dark:text-white text-xs uppercase">Dermatology</h4>
                        <ul className="space-y-2 text-sm">
                          <li className="group relative cursor-pointer text-muted-foreground dark:text-slate-400 transition-colors duration-300 hover:text-primary dark:hover:text-red-500">
                            <span className="relative inline-block">
                              Derma Miracle
                              <span className="absolute left-0 -bottom-0.5 h-[2px] w-full bg-gradient-to-r from-primary to-red-800 scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />
                            </span>
                          </li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-bold mb-3 text-foreground dark:text-white text-xs uppercase">Jewellery</h4>
                        <ul className="space-y-2 text-sm">
                          <li className="group relative cursor-pointer text-muted-foreground dark:text-slate-400 transition-colors duration-300 hover:text-primary dark:hover:text-red-500">
                            <span className="relative inline-block">
                              Jewelsify
                              <span className="absolute left-0 -bottom-0.5 h-[2px] w-full bg-gradient-to-r from-primary to-red-800 scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />
                            </span>
                          </li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-bold mb-3 text-foreground dark:text-white text-xs uppercase">Institute</h4>
                        <ul className="space-y-2 text-sm">
                          <li className="group relative cursor-pointer text-muted-foreground dark:text-slate-400 transition-colors duration-300 hover:text-primary dark:hover:text-red-500">
                            <span className="relative inline-block">
                              Eden IAS
                              <span className="absolute left-0 -bottom-0.5 h-[2px] w-full bg-gradient-to-r from-primary to-red-800 scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />
                            </span>
                          </li>
                          <li className="group relative cursor-pointer text-muted-foreground dark:text-slate-400 transition-colors duration-300 hover:text-primary dark:hover:text-red-500">
                            <span className="relative inline-block">
                              Chanakya IAS Academy
                              <span className="absolute left-0 -bottom-0.5 h-[2px] w-full bg-gradient-to-r from-primary to-red-800 scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />
                            </span>
                          </li>
                          <li className="group relative cursor-pointer text-muted-foreground dark:text-slate-400 transition-colors duration-300 hover:text-primary dark:hover:text-red-500">
                            <span className="relative inline-block">
                              Chimes Aviation Academy
                              <span className="absolute left-0 -bottom-0.5 h-[2px] w-full bg-gradient-to-r from-primary to-red-800 scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />
                            </span>
                          </li>
                        </ul>
                      </div>
                    </div>
                    <div className="space-y-8">
                      <div>
                        <h4 className="font-bold mb-3 text-slate-900 dark:text-white text-xs uppercase">Health & Wellness</h4>
                        <ul className="space-y-2 text-sm">
                          <li className="group relative cursor-pointer text-muted-foreground dark:text-slate-400 transition-colors duration-300 hover:text-primary dark:hover:text-red-500">
                            <span className="relative inline-block">
                              Health Upwardly Mobile
                              <span className="absolute left-0 -bottom-0.5 h-[2px] w-full bg-gradient-to-r from-primary to-red-800 scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />
                            </span>
                          </li>
                          <li className="group relative cursor-pointer text-muted-foreground dark:text-slate-400 transition-colors duration-300 hover:text-primary dark:hover:text-red-500">
                            <span className="relative inline-block">
                              Wellpro
                              <span className="absolute left-0 -bottom-0.5 h-[2px] w-full bg-gradient-to-r from-primary to-red-800 scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />
                            </span>
                          </li>
                          <li className="group relative cursor-pointer text-muted-foreground dark:text-slate-400 transition-colors duration-300 hover:text-primary dark:hover:text-red-500">
                            <span className="relative inline-block">
                              WakeUp Life
                              <span className="absolute left-0 -bottom-0.5 h-[2px] w-full bg-gradient-to-r from-primary to-red-800 scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />
                            </span>
                          </li>
                          <li className="group relative cursor-pointer text-muted-foreground dark:text-slate-400 transition-colors duration-300 hover:text-primary dark:hover:text-red-500">
                            <span className="relative inline-block">
                              Kadji Care
                              <span className="absolute left-0 -bottom-0.5 h-[2px] w-full bg-gradient-to-r from-primary to-red-800 scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />
                            </span>
                          </li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-bold mb-3 text-slate-900 dark:text-white text-xs uppercase">Automobile</h4>
                        <ul className="space-y-2 text-sm">
                          <li className="group relative cursor-pointer text-muted-foreground dark:text-slate-400 transition-colors duration-300 hover:text-primary dark:hover:text-red-500">
                            <span className="relative inline-block">
                              IPLTech Electric
                              <span className="absolute left-0 -bottom-0.5 h-[2px] w-full bg-gradient-to-r from-primary to-red-800 scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />
                            </span>
                          </li>
                          <li className="group relative cursor-pointer text-muted-foreground dark:text-slate-400 transition-colors duration-300 hover:text-primary dark:hover:text-red-500">
                            <span className="relative inline-block">
                              Sukoon Solutions
                              <span className="absolute left-0 -bottom-0.5 h-[2px] w-full bg-gradient-to-r from-primary to-red-800 scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />
                            </span>
                          </li>
                          <li className="group relative cursor-pointer text-muted-foreground dark:text-slate-400 transition-colors duration-300 hover:text-primary dark:hover:text-red-500">
                            <span className="relative inline-block">
                              Hydra Electric
                              <span className="absolute left-0 -bottom-0.5 h-[2px] w-full bg-gradient-to-r from-primary to-red-800 scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />
                            </span>
                          </li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-bold mb-3 text-slate-900 dark:text-white text-xs uppercase">Life Coach</h4>
                        <ul className="space-y-2 text-sm">
                          <li className="group relative cursor-pointer text-muted-foreground dark:text-slate-400 transition-colors duration-300 hover:text-primary dark:hover:text-red-500">
                            <span className="relative inline-block">
                              Deepak Bajaj
                              <span className="absolute left-0 -bottom-0.5 h-[2px] w-full bg-gradient-to-r from-primary to-red-800 scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />
                            </span>
                          </li>
                        </ul>
                      </div>
                    </div>
                    <div className="space-y-8">
                      <div>
                        <h4 className="font-bold mb-3 text-slate-900 dark:text-white text-xs uppercase">Education</h4>
                        <ul className="space-y-2 text-sm">
                          <li className="group relative cursor-pointer text-muted-foreground dark:text-slate-400 transition-colors duration-300 hover:text-primary dark:hover:text-red-500">
                            <span className="relative inline-block">
                              Gyan Vihar University
                              <span className="absolute left-0 -bottom-0.5 h-[2px] w-full bg-gradient-to-r from-primary to-red-800 scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />
                            </span>
                          </li>
                          <li className="group relative cursor-pointer text-muted-foreground dark:text-slate-400 transition-colors duration-300 hover:text-primary dark:hover:text-red-500">
                            <span className="relative inline-block">
                              Mount Olympus School
                              <span className="absolute left-0 -bottom-0.5 h-[2px] w-full bg-gradient-to-r from-primary to-red-800 scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />
                            </span>
                          </li>
                          <li className="group relative cursor-pointer text-muted-foreground dark:text-slate-400 transition-colors duration-300 hover:text-primary dark:hover:text-red-500">
                            <span className="relative inline-block">
                              Dewan V.S. Group Of Institution
                              <span className="absolute left-0 -bottom-0.5 h-[2px] w-full bg-gradient-to-r from-primary to-red-800 scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />
                            </span>
                          </li>
                          <li className="group relative cursor-pointer text-muted-foreground dark:text-slate-400 transition-colors duration-300 hover:text-primary dark:hover:text-red-500">
                            <span className="relative inline-block">
                              NDIM
                              <span className="absolute left-0 -bottom-0.5 h-[2px] w-full bg-gradient-to-r from-primary to-red-800 scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />
                            </span>
                          </li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-bold mb-3 text-slate-900 dark:text-white text-xs uppercase">Business</h4>
                        <ul className="space-y-2 text-sm">
                          <li className="group relative cursor-pointer text-muted-foreground dark:text-slate-400 transition-colors duration-300 hover:text-primary dark:hover:text-red-500">
                            <span className="relative inline-block">
                              Airlines Technology
                              <span className="absolute left-0 -bottom-0.5 h-[2px] w-full bg-gradient-to-r from-primary to-red-800 scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />
                            </span>
                          </li>
                          <li className="group relative cursor-pointer text-muted-foreground dark:text-slate-400 transition-colors duration-300 hover:text-primary dark:hover:text-red-500">
                            <span className="relative inline-block">
                              Artsy Craftsy
                              <span className="absolute left-0 -bottom-0.5 h-[2px] w-full bg-gradient-to-r from-primary to-red-800 scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />
                            </span>
                          </li>
                          <li className="group relative cursor-pointer text-muted-foreground dark:text-slate-400 transition-colors duration-300 hover:text-primary dark:hover:text-red-500">
                            <span className="relative inline-block">
                              Masan Group
                              <span className="absolute left-0 -bottom-0.5 h-[2px] w-full bg-gradient-to-r from-primary to-red-800 scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />
                            </span>
                          </li>
                          <li className="group relative cursor-pointer text-muted-foreground dark:text-slate-400 transition-colors duration-300 hover:text-primary dark:hover:text-red-500">
                            <span className="relative inline-block">
                              Olive Apartment
                              <span className="absolute left-0 -bottom-0.5 h-[2px] w-full bg-gradient-to-r from-primary to-red-800 scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />
                            </span>
                          </li>
                        </ul>
                      </div>
                      <a href="/caselets" className="inline-flex items-center gap-2 text-orange-600 font-bold text-sm mt-4 hover:underline">View More →</a>
                    </div>
                    <div className="relative rounded-xl overflow-hidden bg-muted dark:bg-slate-900">>
                      <img src="/images/Caselets.webp" alt="Industries" className="absolute inset-0 w-full h-full object-cover" />
                    </div>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </div>

        {/* Right Actions */}
        <div className="hidden md:flex items-center gap-4">
          {/* Toggle Theme */}
          <button
            onClick={() => setIsDark(!isDark)}
            className="w-10 h-10 rounded-full
           border border-white/30 dark:border-white/10
           flex items-center justify-center
           bg-white/60 dark:bg-black/40
           backdrop-blur-md
           hover:bg-white/80 dark:hover:bg-black/60
           transition-all shadow-sm"
          >
            {isDark ? <Sun className="w-4 h-4 text-orange-400" /> : <Moon className="w-4 h-4 text-foreground" />}
          </button>

          <MagneticButton>
            <a
              href="#work"
              className="relative overflow-hidden px-5 py-2.5 rounded-full text-xs font-black
                         border border-border dark:border-white/20
                         text-foreground dark:text-white
                         hover:bg-black hover:text-white
                         dark:hover:bg-white dark:hover:text-black
                         transition-all
                         before:absolute before:inset-0
                         before:-translate-x-full before:bg-gradient-to-r
                         before:from-transparent before:via-white/30 before:to-transparent
                         before:animate-[shine_3.5s_linear_infinite]
                         isolate before:pointer-events-none"
            >
              <span className="relative z-10">PORTFOLIO</span>
            </a>
          </MagneticButton>

          <MagneticButton>
            <a
              href="#contact"
              className="relative overflow-hidden px-6 py-2.5 rounded-full
                         bg-gradient-to-r from-primary to-red-700
                         text-white text-xs font-black tracking-widest
                         shadow-lg shadow-primary/30 hover:shadow-primary/50
                         backdrop-blur-md transition-all
                         before:absolute before:inset-0
                         before:-translate-x-full before:bg-gradient-to-r
                         before:from-transparent before:via-white/40 before:to-transparent
                         before:animate-[shine_3.5s_linear_infinite]
                         isolate before:pointer-events-none"
            >
              <span className="relative z-10">GET STARTED NOW</span>
            </a>
          </MagneticButton>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="lg:hidden relative z-50 w-10 h-10 flex flex-col items-center justify-center gap-1.5"
        >
          <motion.span animate={{ rotate: isMenuOpen ? 45 : 0, y: isMenuOpen ? 6.5 : 0 }} className="w-5 h-[2px] bg-slate-900 dark:bg-white" />
          <motion.span animate={{ opacity: isMenuOpen ? 0 : 1 }} className="w-5 h-[2px] bg-slate-900 dark:bg-white" />
          <motion.span animate={{ rotate: isMenuOpen ? -45 : 0, y: isMenuOpen ? -6.5 : 0 }} className="w-5 h-[2px] bg-slate-900 dark:bg-white" />
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
            className="fixed inset-0 z-40 bg-background dark:bg-zinc-950 lg:hidden flex flex-col pt-32 px-8 gap-6 overflow-y-auto"
          >
            {['HOME', 'REVENUE & CRO', 'UX & DESIGN', 'INDUSTRIES'].map((item, i) => (
              <motion.a
                key={item} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}
                onClick={() => setIsMenuOpen(false)}
                className="text-3xl font-black text-foreground dark:text-white border-b border-border dark:border-white/5 pb-4"
              >
                {item}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}