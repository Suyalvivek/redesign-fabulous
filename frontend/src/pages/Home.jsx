import React from "react";
import { HeroSection } from "../components/HeroSection";
import { ClientsMarquee } from "../components/ClientsMarquee";
import { WhyUs } from "../components/WhyUs";
import { ServicesSection } from "../components/ServicesSection";
import { ProcessSection } from "../components/ProcessSection";
import { PortfolioSection } from "../components/PortfolioSection";
import { ContactSection } from "../components/ContactSection";
import { FAQ } from "../components/FAQ";
import TestimonialsSection from "../components/TestimonialsSection";
import { ResultsCTA } from "../components/ResultsCTA";
import { GrowthMaestro } from "../components/GrowthMaestro";

export function Home() {
    return (
        <div className="relative overflow-hidden">
            <HeroSection />
            <ClientsMarquee />

            {/* New Flow: Services First (Solution) */}
            <ServicesSection />

            {/* Then Why Us (Differentiation) */}
            <WhyUs />
            <GrowthMaestro />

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
        </div>
    );
}
