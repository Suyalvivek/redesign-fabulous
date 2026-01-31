import React, { useEffect, useState, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { INDUSTRY_DETAILS } from '../data/industry_details';
import { getIndustryProjectImage } from '../utils/industryImages';
import {
    Search, Target, Lightbulb, PenTool, CheckCircle,
    TrendingUp, FileText, Code, Megaphone, Settings,
    Zap, Users, Layout, Cpu, RefreshCcw, ClipboardCheck,
    Dna, Layers, Rocket, Compass, Eye, List, Map as MapIcon, Palette,
    ShieldCheck, BarChart3, Briefcase, MessageSquare,
    Globe, Share2, MousePointerClick, Heart
} from 'lucide-react';

const PROCESS_ICONS = {
    understand: Search,
    define: Target,
    ideate: Lightbulb,
    design: PenTool,
    test: CheckCircle,
    strategy: MapIcon,
    content: FileText,
    development: Code,
    marketing: Megaphone,
    optimization: Settings,
    research: Search,
    discovery: Compass,
    audit: ClipboardCheck,
    architecture: Layers,
    deployment: Rocket,
    "patient research": Users,
    "ux/ui prototyping": Layout,
    "automation integration": Cpu,
    "feedback loop": RefreshCcw,
    "system audit": ClipboardCheck,
    "data mapping": Dna,
    "agile development": Rocket,
    "security testing": Zap,
    "creative discovery": Eye,
    "visual storytelling": Palette,
    "platform engineering": Layers,
    "global launch": Rocket,
    "market sentiment analysis": TrendingUp,
    "ux overhaul": Layout,
    "d2c integration": Cpu,
    "social synchrony": RefreshCcw,
    "architecture design": Layers,
    "recommendation logic": Lightbulb,
    "cdn optimization": Zap,
    "user beta testing": CheckCircle,
    "brand sensomics": Eye,
    "u-commerce setup": Layout,
    "logistics integration": Cpu,
    "growth hacking": Rocket,
    "traffic load testing": Zap,
    "personalization engine": Lightbulb,
    "ui optimization": Layout,
    "scale-up strategy": TrendingUp,
    "corporate audit": ClipboardCheck,
    "positioning strategy": Target,
    "authority content": FileText,
    "lead funnel setup": Megaphone,
    "site visits": MapIcon,
    "3d mapping": Layers,
    "trust architecture": Dna,
    "technology": Cpu,
    "analysis": BarChart3,
    "stakeholder interviews": Users,
    "implementation": Rocket,
    "engagement": MessageSquare,
    "security first": ShieldCheck,
    "redesign": Palette,
    "automation": Cpu,
    "consultancy": Briefcase,
    "web upgrade": Globe,
    "community": Share2,
    "ads management": MousePointerClick,
    "community building": Heart,
    "launch": Rocket,
    "testing": CheckCircle,
    "ux design": Layout
};

/**
 * Component to handle long screenshots that auto-scroll like a video scan.
 * Uses CSS animations for reliable "pause on hover" behavior.
 */
const AutoScrollHeroImage = ({ src, alt }) => {
    const [isPaused, setIsPaused] = useState(false);

    return (
        <div
            className="w-full relative group cursor-pointer overflow-hidden rounded-2xl shadow-2xl border border-white/10 bg-muted"
            style={{ height: '600px' }} // Fixed viewing window
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
        >
            <style>
                {`
                @keyframes scrollScan {
                    0% { transform: translateY(0); }
                    100% { transform: translateY(calc(-100% + 600px)); }
                }
                `}
            </style>
            <div
                className="w-full"
                style={{
                    animation: 'scrollScan 15s linear infinite alternate',
                    animationPlayState: isPaused ? 'paused' : 'running',
                    willChange: 'transform' // Optimize performance
                }}
            >
                <img
                    src={src}
                    alt={alt}
                    className="w-full h-auto object-cover object-top block"
                />
            </div>

            {/* Control Hint */}
            <div className={`absolute bottom-6 right-6 px-4 py-2 rounded-full text-sm font-medium border border-white/10 transition-opacity backdrop-blur-md ${isPaused ? 'bg-red-600/90 text-white opacity-100' : 'bg-black/40 text-white/50 opacity-0 group-hover:opacity-100'}`}>
                {isPaused ? "Paused" : "Hover to pause"}
            </div>
        </div>
    );
};

export function IndustryDetail() {
    const { category, id } = useParams();
    const industryData = INDUSTRY_DETAILS[id];

    // Scroll to top
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [id]);

    if (!industryData) {
        return (
            <div className="pt-32 pb-20 px-4 min-h-screen container mx-auto text-center">
                <h1 className="text-4xl font-bold mb-4">Case Study Not Found</h1>
                <p className="text-muted-foreground mb-8">The requested industry case study could not be found.</p>
                <Link to={`/industries/${category}`} className="text-primary hover:underline">
                    &larr; Back to {category?.replace(/-/g, ' ')}
                </Link>
            </div>
        );
    }

    // Try to load dynamic image, fallback to data image if needed (though data image might be broken)
    const dynamicImage = getIndustryProjectImage(category, id);
    // If dynamicImage exists, use it. Else check if industryData.heroImage is a placeholder (starts with /images/case-studies/...).
    // Since we know those placeholders are broken, we rely on dynamicImage. 
    // If neither, show a fallback div?
    // const heroImage = dynamicImage || industryData.heroImage; // This line is no longer needed

    return (
        <div className="pt-32 pb-20 px-4 min-h-screen container mx-auto">
            <Link to={`/industries/${category}`} className="text-primary hover:underline mb-8 block font-medium">
                &larr; Back to {category?.replace(/-/g, ' ')}
            </Link>

            {/* Header */}
            <div className="mb-12">
                <h1 className="text-4xl md:text-6xl font-black mb-6 leading-tight">
                    {industryData.title}
                </h1>
                <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl leading-relaxed mb-8">
                    {industryData.subtitle}
                </p>

                {/* Hero Image Section - Scrollable */}
                {dynamicImage ? (
                    <AutoScrollHeroImage src={dynamicImage} alt={industryData.title} />
                ) : (
                    /* Fallback for missing image */
                    <div className="rounded-2xl overflow-hidden shadow-2xl border border-border aspect-video md:aspect-[21/9] bg-muted relative flex items-center justify-center">
                        <div className="text-center p-8">
                            <p className="text-muted-foreground text-lg mb-2">{industryData.title}</p>
                            <p className="text-xs text-muted-foreground opacity-50">No preview available</p>
                        </div>
                    </div>
                )}
            </div>

            {/* Overview */}
            <section className="mb-20">
                <h2 className="text-2xl font-bold mb-4 border-l-4 border-red-600 pl-4 text-black dark:text-white">Project Overview</h2>
                <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed max-w-4xl">
                    {industryData.overview}
                </p>
            </section>

            {/* Challenges & Solutions Grid */}
            <div className="grid md:grid-cols-2 gap-12 mb-20">
                <div className="bg-red-50/50 dark:bg-red-900/10 p-8 rounded-2xl border border-red-100 dark:border-red-900/20">
                    <h2 className="text-2xl font-bold mb-6 text-red-600 dark:text-red-400">The Challenges</h2>
                    <ul className="space-y-6">
                        {industryData.challenges.map((challenge, index) => (
                            <li key={index}>
                                <h3 className="font-bold text-lg mb-2 text-foreground">{challenge.title}</h3>
                                <p className="text-muted-foreground font-medium leading-relaxed">{challenge.description}</p>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="bg-green-50/50 dark:bg-green-900/10 p-8 rounded-2xl border border-green-100 dark:border-green-900/20">
                    <h2 className="text-2xl font-bold mb-6 text-green-600 dark:text-green-400">Our Solutions</h2>
                    <ul className="space-y-6">
                        {industryData.solutions.map((solution, index) => (
                            <li key={index}>
                                <h3 className="font-bold text-lg mb-2 text-foreground">{solution.title}</h3>
                                <p className="text-muted-foreground font-medium leading-relaxed">{solution.description}</p>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            {/* Process */}
            {industryData.process && (
                <section className="mb-20">
                    <h2 className="text-3xl font-bold mb-8 text-center">Our Design Process</h2>
                    <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                        {industryData.process.map((step, index) => {
                            const stepLower = step.toLowerCase().split(':')[0].trim();
                            const IconComponent = PROCESS_ICONS[stepLower] || null;

                            return (
                                <div key={index} className="bg-card border border-border p-6 rounded-xl text-center shadow-sm hover:shadow-md transition-all group">
                                    <div className="mb-4 flex justify-center">
                                        {IconComponent ? (
                                            <div className="p-3 rounded-2xl bg-primary/10 text-primary group-hover:scale-110 transition-transform duration-300">
                                                <IconComponent size={32} />
                                            </div>
                                        ) : (
                                            <span className="block text-4xl font-black text-muted/20 dark:text-muted/10">0{index + 1}</span>
                                        )}
                                    </div>
                                    <p className="font-medium text-foreground text-sm uppercase tracking-wider mb-2">Step 0{index + 1}</p>
                                    <p className="font-bold text-foreground leading-tight">{step}</p>
                                </div>
                            );
                        })}
                    </div>
                </section>
            )}

            {/* Results */}
            <section className="mb-20 bg-black text-white p-10 md:p-16 rounded-3xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-red-600/20 rounded-full blur-[80px]" />
                <div className="relative z-10">
                    <h2 className="text-3xl font-bold mb-8">Key Results</h2>
                    <div className="grid md:grid-cols-3 gap-8">
                        {industryData.results.map((result, index) => (
                            <div key={index} className="border-l-2 border-red-600 pl-6">
                                <p className="text-lg font-medium leading-relaxed">{result}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
