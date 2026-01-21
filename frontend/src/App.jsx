import { useState, useEffect } from "react";
import { AnimatePresence } from "framer-motion";

import { LoadingScreen } from "./components/LoadingScreen";
import { CustomCursor } from "./components/CustomCursor";
import { FloatingElements } from "./components/FloatingElements";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { ClientsMarquee } from "./components/ClientsMarquee";
import { ServicesSection } from "./components/ServicesSection";
import { PortfolioSection } from "./components/PortfolioSection";
import { AboutSection } from "./components/AboutSection";
import { ContactSection } from "./components/ContactSection";
import TestimonialsSection from "./components/TestimonialsSection";
import CaseStudiesPreview from "./components/CaseStudiesPreview";
import {Footer} from "./components/Footer";

import "./App.css";


function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [isDark]);

  useEffect(() => {
    // Safety fallback in case LoadingScreen never resolves
    const timeout = setTimeout(() => {
      setIsLoading(false);
    }, 4000);

    return () => clearTimeout(timeout);
  }, []);

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading && (
          <LoadingScreen onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      {!isLoading && (
        <>
          <CustomCursor />
          <FloatingElements />
          <Navbar isDark={isDark} setIsDark={setIsDark} />

          <main className="relative overflow-hidden">
            <HeroSection />
            <ClientsMarquee />
            <ServicesSection />
            <PortfolioSection />

            <AboutSection />
            <CaseStudiesPreview />
            <TestimonialsSection />
            <ContactSection />
          </main>

          <Footer />
        </>
      )}
    </>
  );
}

export default App;