import { useState, useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import { Routes, Route } from "react-router-dom";

import { LoadingScreen } from "./components/LoadingScreen";
import { CustomCursor } from "./components/CustomCursor";
import { FloatingElements } from "./components/FloatingElements";
import { Navbar } from "./components/Navbar";
import { ScrollToTop } from "./components/ScrollToTop"; // Added import

import { Home } from "./pages/Home";
import { Services } from "./pages/Services";
import { ServiceDetail } from "./pages/ServiceDetail";
import { ServicesSubroute } from "./pages/ServicesSubroute";
import { Solutions } from "./pages/Solutions";
import { SolutionDetail } from "./pages/SolutionDetail";
import { SolutionsSubroute } from "./pages/SolutionsSubroute";
import { Industries } from "./pages/Industries";
import { IndustryCategory } from "./pages/IndustryCategory";
import { IndustryDetail } from "./pages/IndustryDetail";
import { IndustriesSubroute } from "./pages/IndustriesSubroute";
import { About } from "./pages/MorePages";
import { Resources } from "./pages/Resources";
import { CaseStudies } from "./pages/CaseStudies";
import { Careers } from "./pages/Careers";
import { Contact } from "./pages/Contact";
import { AboutUs } from "./pages/AboutUs";
import { MediaFeatures } from "./pages/MediaFeatures";
import { ResourceCategory } from "./pages/ResourceCategory";
import { BlogDetail } from "./pages/BlogDetail";
import { GrowthPlaybook } from "./pages/resources/GrowthPlaybook";
import { ToolsLibrary } from "./pages/resources/ToolsLibrary";
import { PrivacyPolicy } from "./pages/legal/PrivacyPolicy";
import { RefundPolicy } from "./pages/legal/RefundPolicy";
import { TermsOfService } from "./pages/legal/TermsOfService";
import { Footer } from "./components/Footer";

import "./App.css";

function App() {
  const [isLoading, setIsLoading] = useState(() => {
    // Only show loading screen once per session
    if (typeof window !== 'undefined') {
      return !sessionStorage.getItem("app_loaded");
    }
    return true;
  });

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
    if (!isLoading) return;

    // Safety fallback in case LoadingScreen never resolves
    const timeout = setTimeout(() => {
      setIsLoading(false);
      sessionStorage.setItem("app_loaded", "true");
    }, 4000);

    return () => clearTimeout(timeout);
  }, [isLoading]);

  const handleLoadingComplete = () => {
    setIsLoading(false);
    sessionStorage.setItem("app_loaded", "true");
  };

  return (
    <>
      <ScrollToTop /> {/* Added ScrollToTop */}
      <AnimatePresence mode="wait">
        {isLoading && <LoadingScreen onComplete={handleLoadingComplete} />}
      </AnimatePresence>

      {!isLoading && (
        <>
          <CustomCursor />
          <FloatingElements />
          <Navbar isDark={isDark} setIsDark={setIsDark} />

          <main className="relative overflow-hidden min-h-screen">
            <Routes>
              <Route path="/" element={<Home />} />

              {/* Main Categories */}
              <Route path="/services" element={<Services />} />
              <Route path="/solutions" element={<Solutions />} />
              <Route path="/industries" element={<Industries />} />
              <Route path="/case-studies" element={<CaseStudies />} />
              <Route path="/case-studies/:filter" element={<CaseStudies />} />
              <Route path="/resources" element={<Resources />} />
              <Route path="/resources/growth" element={<GrowthPlaybook />} />
              <Route path="/resources/tools" element={<ToolsLibrary />} />
              <Route
                path="/resources/:category"
                element={<ResourceCategory />}
              />
              <Route
                path="/resources/blogs/:id"
                element={<BlogDetail />}
              />
              <Route path="/about" element={<About />} />
              <Route path="/about-us" element={<AboutUs />} />
              <Route path="/careers" element={<Careers />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/media-features" element={<MediaFeatures />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path="/refund-policy" element={<RefundPolicy />} />
              <Route path="/terms-of-service" element={<TermsOfService />} />

              {/* Dynamic Sub-pages */}
              <Route path="/services/:id" element={<ServicesSubroute />} />
              <Route path="/solutions/:id" element={<SolutionsSubroute />} />
              <Route
                path="/industries/:category"
                element={<IndustriesSubroute />}
              />
              <Route
                path="/industries/:category/:id"
                element={<IndustryDetail />}
              />
            </Routes>
          </main>

          <Footer />
        </>
      )}
    </>
  );
}

export default App;
