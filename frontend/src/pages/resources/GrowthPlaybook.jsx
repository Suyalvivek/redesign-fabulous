import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
    Download,
    ArrowRight,
    Target,
    Users,
    BarChart3,
    Rocket,
    Layers,
    Search,
    MessageSquare,
    CheckCircle,
    TrendingUp,
    ShieldCheck
} from 'lucide-react';

export function GrowthPlaybook() {

    // Scroll to top on mount
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const handleDownload = () => {
        // In a real app, this would trigger a file download
        alert("This would download the 'Agile Growth Engine Playbook.pdf'");
    };

    const tableOfContents = [
        "I. Executive Summary & Vision",
        "II. The AARRR Funnel Framework",
        "III. Tactical Implementation",
        "IV. Experimentation & Optimization",
        "V. Measurement & Analytics"
    ];

    return (
        <div className="min-h-screen bg-background text-foreground font-sans pt-20">

            {/* HERO SECTION */}
            <section className="relative py-20 px-4 overflow-hidden">
                <div className="absolute inset-0 bg-primary/5 -z-10" />
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[100px] -z-10" />

                <div className="container mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-bold uppercase tracking-wider mb-6">
                            <Rocket size={14} /> Official Playbook
                        </div>
                        <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight">
                            The <span className="text-primary">Agile Growth</span> Engine
                        </h1>
                        <p className="text-xl text-muted-foreground mb-8 leading-relaxed max-w-xl">
                            A comprehensive strategic roadmap for sustainable and scalable business growth.
                            Master the art of customer acquisition, retention, and revenue optimization.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <button
                                onClick={handleDownload}
                                className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-xl font-bold text-lg hover:bg-primary/90 transition-all hover:scale-105 shadow-lg shadow-primary/25"
                            >
                                <Download size={22} /> Download Playbook PDF
                            </button>
                            <Link
                                to="/services"
                                className="inline-flex items-center justify-center gap-2 bg-card border border-border text-foreground px-8 py-4 rounded-xl font-bold text-lg hover:border-primary/50 hover:text-primary transition-all"
                            >
                                Explore Services
                            </Link>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, rotateY: 30 }}
                        animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="relative lg:h-[600px] flex items-center justify-center perspective-1000"
                    >
                        {/* 3D Book Mockup Effect */}
                        <div className="relative w-[350px] aspect-[2/3] group cursor-pointer transition-transform duration-500 hover:rotate-y-12 hover:rotate-x-6 hover:scale-105">
                            <div className="absolute inset-0 bg-primary/20 blur-[60px] rounded-full group-hover:bg-primary/30 transition-all" />
                            <img
                                src="/images/resources/growth/playbook-cover.png"
                                alt="Agile Growth Engine Playbook Cover"
                                className="relative z-10 w-full h-full object-cover rounded-md shadow-2xl shadow-black/50"
                            />
                            {/* Highlight / Glare */}
                            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity z-20 pointer-events-none rounded-md" />
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* TABLE OF CONTENTS */}
            <section className="py-16 px-4 border-b border-border/50">
                <div className="container mx-auto max-w-4xl">
                    <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
                        <Layers className="text-primary" /> What's Inside
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {tableOfContents.map((chapter, i) => (
                            <div key={i} className="flex items-center gap-4 p-4 rounded-xl bg-secondary/50 border border-border hover:border-primary/30 transition-colors">
                                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-sm shrink-0">
                                    {i + 1}
                                </div>
                                <span className="font-medium text-lg">{chapter}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* PLAYBOOK CONTENT PREVIEW SECTIONS */}

            {/* 1. Executive Summary */}
            <section className="py-24 px-4 container mx-auto max-w-5xl">
                <div className="flex flex-col md:flex-row gap-12 items-start">
                    <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                        <Target size={32} />
                    </div>
                    <div>
                        <h2 className="text-3xl font-bold mb-6">I. Executive Summary & Vision</h2>
                        <div className="prose dark:prose-invert max-w-none text-lg text-muted-foreground leading-relaxed">
                            <p className="mb-4">
                                Growth is not an accident; it is an engineered outcome. The Agile Growth Engine operates on the principle that sustainable scaling requires a holistic alignment of product, market, and customer journey.
                            </p>
                            <p>
                                This playbook outlines a shift from "marketing as an expense" to "marketing as a revenue driver," utilizing data-driven insights to identify challenges and capitalize on high-impact opportunities. Our vision is to empower your team to set and achieve SMART (Specific, Measurable, Achievable, Relevant, Time-bound) growth goals.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <div className="h-px w-full bg-border/50 max-w-6xl mx-auto" />

            {/* 2. The AARRR Funnel */}
            <section className="py-24 px-4 container mx-auto max-w-5xl">
                <div className="flex flex-col md:flex-row gap-12 items-start">
                    <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                        <Users size={32} />
                    </div>
                    <div className="w-full">
                        <h2 className="text-3xl font-bold mb-6">II. The AARRR Funnel Framework</h2>
                        <p className="text-xl text-muted-foreground mb-12">
                            Also known as "Pirate Metrics," this framework allows us to dissect the customer lifecycle into five actionable stages.
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {[
                                { title: "Acquisition", icon: Search, desc: "Strategies to attract initial users via SEO, Content, and Paid Ads." },
                                { title: "Activation", icon: ZapIcon, desc: "Ensuring users have a 'Aha!' moment and realize value immediately." },
                                { title: "Retention", icon: ShieldCheck, desc: "Keeping users engaged to increase Lifetime Value (LTV)." },
                                { title: "Referral", icon: MessageSquare, desc: "Incentivizing existing users to become brand advocates." },
                                { title: "Revenue", icon: TrendingUp, desc: "Monetization strategies to maximize profitability." },
                            ].map((item, idx) => (
                                <div key={idx} className="bg-card p-6 rounded-2xl border border-border shadow-sm hover:shadow-md transition-all hover:border-primary/40 group">
                                    <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-colors">
                                        <item.icon size={20} />
                                    </div>
                                    <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                                    <p className="text-muted-foreground text-sm">{item.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <div className="h-px w-full bg-border/50 max-w-6xl mx-auto" />

            {/* 3. Tactical Implementation */}
            <section className="py-24 px-4 container mx-auto max-w-5xl">
                <div className="flex flex-col md:flex-row gap-12 items-start">
                    <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                        <Rocket size={32} />
                    </div>
                    <div>
                        <h2 className="text-3xl font-bold mb-6">III. Tactical Implementation</h2>
                        <p className="text-lg text-muted-foreground mb-8">
                            Strategy without execution is hallucination. This section details the "How-To" of growth.
                        </p>
                        <ul className="space-y-4">
                            {[
                                "Multi-Channel Orchestration: Integrating SEO, Email, and Social.",
                                "Content Strategy: Creating assets that map to buyer journey stages.",
                                "Lead Nurturing: Automated workflows to warm up cold prospects.",
                                "Sales Alignment: feedback loops between marketing and sales teams."
                            ].map((item, i) => (
                                <li key={i} className="flex items-start gap-3">
                                    <CheckCircle className="text-primary mt-1 shrink-0" size={20} />
                                    <span className="text-lg font-medium">{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            {/* CTA Bottom */}
            <section className="py-24 px-4 bg-primary text-primary-foreground text-center">
                <div className="container mx-auto max-w-4xl">
                    <h2 className="text-4xl font-bold mb-6">Ready to Engineer Your Growth?</h2>
                    <p className="text-xl opacity-90 mb-10 max-w-2xl mx-auto">
                        Get the full playbook with detailed worksheets, checklists, and templates to start implementing the engine today.
                    </p>
                    <button
                        onClick={handleDownload}
                        className="inline-flex items-center justify-center gap-2 bg-white text-primary px-10 py-5 rounded-2xl font-bold text-xl hover:bg-gray-100 transition-transform hover:-translate-y-1 shadow-2xl"
                    >
                        <Download size={24} /> Download Full PDF
                    </button>
                </div>
            </section>

        </div>
    );
}

// Helper icon component for standard lucide icons used in map
const ZapIcon = ({ size, className }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
    >
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
    </svg>
);
