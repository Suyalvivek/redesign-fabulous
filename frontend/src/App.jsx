import { useState, useEffect } from "react";
import { AnimatePresence } from "framer-motion";

import { LoadingScreen } from "./components/LoadingScreen";
import { CustomCursor } from "./components/CustomCursor";
import { FloatingElements } from "./components/FloatingElements";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { ClientsMarquee } from "./components/ClientsMarquee";
import { WhyUs } from "./components/WhyUs";
import { ServicesSection } from "./components/ServicesSection";
import { ProcessSection } from "./components/ProcessSection";
import { PortfolioSection } from "./components/PortfolioSection";
// Removed redundant AboutSection
// Removed redundant CaseStudiesPreview
import { ContactSection } from "./components/ContactSection";
import { FAQ } from "./components/FAQ";
import TestimonialsSection from "./components/TestimonialsSection";
import { ResultsCTA } from "./components/ResultsCTA";
import { Footer } from "./components/Footer";

import "./App.css";
import { GrowthMaestro } from "./components/GrowthMaestro";


function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isDark, setIsDark] = useState(() => {
    const savedTheme = localStorage.getItem("theme");
    return savedTheme ? savedTheme === "dark" : true;
  });

  useEffect(() => {
    const root = document.documentElement;

    if (isDark) {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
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

            {/* New Flow: Services First (Solution) */}
            <ServicesSection />

            {/* Then Why Us (Differentiation) */}
            <WhyUs />
            <GrowthMaestro></GrowthMaestro>

            {/* Then Process (Methodology) */}
            <ProcessSection />

            {/* Then Proof (Portfolio) */}
            <PortfolioSection />

            {/* Then Social Proof (Testimonials) */}
            <TestimonialsSection />

            {/* Objection Handling (FAQ) */}
            <FAQ />

            {/* Final Hard CTA */}
            <ResultsCTA />

            <ContactSection />
          </main>

          <Footer />
        </>
      )}
    </>
  );
}

export default App;