import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    ArrowLeft, CheckCircle, ArrowRight,
    Search, Target, Lightbulb, PenTool,
    Code, Megaphone, Settings, Zap,
    Users, Layout, Cpu, RefreshCcw,
    ClipboardCheck, Dna, Layers, Rocket,
    Compass, Eye, List, TrendingUp, FileText,
    Map as MapIcon, Palette, MapPin, Award, MessageSquare, Share2, Heart, Globe
} from 'lucide-react';
import { SOLUTION_DETAILS } from '../data/solution_details';
import { slugify } from '../utils/slugify';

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
    "creative discovery": Eye,
    "platform engineering": Layers,
    "global launch": Rocket,
    "market analysis": TrendingUp,
    "system audit": ClipboardCheck,
    "data mapping": Dna,
    "agile development": Rocket,
    "security testing": Zap,
    "ux overhaul": Layout,
    "branding": Palette,
    "execution": Zap,
    "scaling": TrendingUp,
    "optimization & growth": TrendingUp,
    // E-commerce
    "ux & conversion audit": ClipboardCheck,
    "acquisition engine": Cpu,
    "retention & loyalty": Heart,
    "continuous scale": TrendingUp,
    // Startup / GTM
    "market insight & positioning": Target,
    "validation sprints": Zap,
    "precision execution": Rocket,
    "scale infrastructure": Layers,
    // B2B Demand Gen
    "abm strategy & mapping": MapIcon,
    "content ecosystem build": FileText,
    "omnichannel distribution": Globe,
    "pipeline acceleration": Zap,
    // Local Business
    "presence optimization": MapPin,
    "the reputation engine": Award,
    "local ad sprints": Megaphone,
    "hyper-local content": Users,
    // Personal Brand
    "narrative strategy": MessageSquare,
    "content operation build": Settings,
    "strategic engagement": Share2,
    "asset optimization": Layout,
    // Lead Generation
    "icp & audience discovery": Search,
    "multi-touch funnel strategy": MapIcon,
    "high-impact execution": Zap,
    "optimization & scaling": TrendingUp
};

export function SolutionDetail() {
    const { id } = useParams();
    // Normalize ID to ensure it matches data keys (handling potential mismatches)
    // We try direct ID first, then fallback to normalized version
    const solution = SOLUTION_DETAILS[id] || SOLUTION_DETAILS[Object.keys(SOLUTION_DETAILS).find(key => slugify(key) === id)];

    // Scroll to top on mount
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [id]);

    if (!solution) {
        return (
            <div className="pt-32 pb-20 px-4 min-h-screen container mx-auto text-center flex flex-col items-center justify-center">
                <h1 className="text-4xl font-bold mb-6">Solution Not Found</h1>
                <p className="text-muted-foreground mb-8">The solution you are looking for does not exist or has been moved.</p>
                <Link to="/solutions" className="text-primary hover:underline flex items-center gap-2">
                    <ArrowLeft size={16} /> Back to Solutions
                </Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background text-foreground font-sans">
            {/* HER0 SECTION */}
            <div className="pt-40 pb-20 px-6 container mx-auto">
                <Link to="/solutions" className="text-primary hover:underline mb-8 inline-flex items-center gap-2 font-medium">
                    <ArrowLeft size={16} /> Back to Solutions
                </Link>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div className="max-w-3xl">
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-4xl md:text-6xl lg:text-7xl font-bold mb-8 capitalize leading-tight"
                        >
                            {solution.title}
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="text-xl md:text-2xl text-muted-foreground leading-relaxed"
                        >
                            {solution.description}
                        </motion.p>
                    </div>

                    {solution.image && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, x: 20 }}
                            animate={{ opacity: 1, scale: 1, x: 0 }}
                            transition={{ delay: 0.2 }}
                            className="relative flex justify-center"
                        >
                            <div className="relative w-full aspect-square max-w-[500px]">
                                <div className="absolute inset-0 bg-primary/20 blur-[80px] rounded-full animate-pulse" />
                                <img
                                    src={solution.image}
                                    alt={solution.title}
                                    className="relative z-10 w-full h-full object-contain drop-shadow-2xl"
                                />
                            </div>
                        </motion.div>
                    )}
                </div>
            </div>

            {/* BENEFITS GRID */}
            {solution.benefits && (
                <div className="py-20 bg-secondary/5 border-y border-border/50">
                    <div className="container mx-auto px-6">
                        <h2 className="text-3xl font-bold mb-12 text-center">Key Benefits</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
                            {solution.benefits.map((benefit, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="bg-card p-6 rounded-2xl border border-border shadow-sm hover:border-primary/50 transition-colors flex items-start gap-4"
                                >
                                    <CheckCircle className="text-primary shrink-0" size={24} />
                                    <p className="text-lg font-medium leading-snug">{benefit}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {/* CORE PILLARS */}
            {solution.pillars && (
                <div className="py-20 container mx-auto px-6">
                    <h2 className="text-3xl md:text-5xl font-bold mb-16 text-center">Core Pillars</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                        {solution.pillars.map((pillar, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="p-8 rounded-3xl bg-secondary/10 border border-border/50 space-y-4"
                            >
                                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary text-2xl font-bold">
                                    0{index + 1}
                                </div>
                                <h3 className="text-2xl font-bold">{pillar.title}</h3>
                                <p className="text-muted-foreground leading-relaxed">
                                    {pillar.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            )}

            {/* PROCESS SECTION */}
            {solution.process && (
                <div className="py-24 container mx-auto px-6">
                    <h2 className="text-3xl md:text-5xl font-bold mb-16 text-center">Our Approach</h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16 max-w-5xl mx-auto relative">
                        {/* Connecting Line (Desktop) */}
                        <div className="hidden md:block absolute top-[24px] left-1/2 -translate-x-1/2 w-0.5 h-[80%] bg-gradient-to-b from-primary/50 to-transparent dashed-line" />

                        {solution.process.map((step, index) => {
                            const stepTitleLower = step.title.toLowerCase();
                            const IconComponent = PROCESS_ICONS[stepTitleLower] || PROCESS_ICONS[Object.keys(PROCESS_ICONS).find(k => stepTitleLower.includes(k))] || null;

                            return (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    className={`relative flex gap-6 ${index % 2 === 0 ? 'md:text-right md:flex-row-reverse' : ''} ${index % 2 !== 0 && 'md:col-start-2'}`}
                                >
                                    {/* Icon / Number Badge */}
                                    <div className="shrink-0 w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center font-bold text-xl ring-4 ring-background z-10 shadow-lg shadow-primary/20 transition-transform hover:scale-110 duration-300">
                                        {IconComponent ? (
                                            <IconComponent size={24} strokeWidth={2.5} />
                                        ) : (
                                            index + 1
                                        )}
                                    </div>

                                    <div className="bg-card/50 backdrop-blur-sm p-6 rounded-2xl border border-border/50 group hover:border-primary/30 transition-all">
                                        <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">{step.title}</h3>
                                        <p className="text-muted-foreground text-lg leading-relaxed">{step.desc}</p>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            )}

            {/* CTA SECTION */}
            <div className="py-24 text-center bg-secondary/5 border-t border-border">
                <div className="container mx-auto px-6">
                    <h2 className="text-3xl md:text-5xl font-bold mb-6">Ready to scale?</h2>
                    <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
                        Partner with our experts to deploy these solutions and drive measurable growth for your business.
                    </p>
                    <Link to="/contact" className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-10 py-5 rounded-2xl font-bold text-xl hover:bg-primary/90 transition-all hover:-translate-y-1 shadow-xl shadow-primary/20">
                        Get a Custom Strategy <ArrowRight size={24} />
                    </Link>
                </div>
            </div>
        </div>
    );
}
