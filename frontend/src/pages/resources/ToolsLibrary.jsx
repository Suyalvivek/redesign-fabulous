import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
    Download,
    ArrowRight,
    Calculator,
    FileSpreadsheet,
    Search,
    Calendar,
    CheckCircle,
    BarChart,
    Mail,
    Zap
} from 'lucide-react';

export function ToolsLibrary() {

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const handleDownload = (toolName) => {
        alert(`Downloading ${toolName}...`);
    };

    const tools = [
        {
            title: "Marketing ROI Calculator",
            category: "Analytics",
            icon: Calculator,
            description: "Excel template to calculate the exact return on investment for your campaigns across all channels.",
            fileType: "XLSX"
        },
        {
            title: "SEO Audit Checklist",
            category: "SEO",
            icon: Search,
            description: "Comprehensive 50-point checklist to ensure your website is perfectly optimized for search engines.",
            fileType: "PDF"
        },
        {
            title: "Social Media Calendar",
            category: "Content",
            icon: Calendar,
            description: "Plan, organize, and schedule your social media content with this customizable Notion template.",
            fileType: "Notion"
        },
        {
            title: "Email Benchmarks Report",
            category: "Email",
            icon: Mail,
            description: "Compare your open and click-through rates against industry standards for 2026.",
            fileType: "PDF"
        },
        {
            title: "Competitor Analysis Framework",
            category: "Strategy",
            icon: BarChart,
            description: "A structured grid to dissect your competitors' strengths, weaknesses, and market positioning.",
            fileType: "PPTX"
        },
        {
            title: "Conversion Optimization Kit",
            category: "CRO",
            icon: Zap,
            description: "Set of tools including wireframe templates and A/B testing hypothesis logs.",
            fileType: "ZIP"
        }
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
                            <Zap size={14} /> Free Resources
                        </div>
                        <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight">
                            The Ultimate <span className="text-primary">Growth Stack</span>
                        </h1>
                        <p className="text-xl text-muted-foreground mb-8 leading-relaxed max-w-xl">
                            Equip your team with the same professional-grade tools, templates, and calculators we use to drive massive growth for our clients.
                        </p>

                        <button
                            onClick={() => document.getElementById('tools-grid').scrollIntoView({ behavior: 'smooth' })}
                            className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-xl font-bold text-lg hover:bg-primary/90 transition-all hover:scale-105 shadow-lg shadow-primary/25"
                        >
                            Browse Tools <ArrowRight size={22} />
                        </button>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, rotateY: -30 }}
                        animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="relative lg:h-[600px] flex items-center justify-center perspective-1000"
                    >
                        {/* 3D Box Mockup */}
                        <div className="relative w-[500px] aspect-[4/3] group cursor-pointer transition-transform duration-500 hover:rotate-y-12 hover:rotate-x-6 hover:scale-105">
                            <div className="absolute inset-0 bg-primary/20 blur-[60px] rounded-full group-hover:bg-primary/30 transition-all" />
                            <img
                                src="/images/resources/tools/toolkit-cover.png"
                                alt="Growth Stack Toolkit"
                                className="relative z-10 w-full h-full object-contain drop-shadow-2xl"
                            />
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* TOOLS GRID */}
            <section id="tools-grid" className="py-24 px-4 container mx-auto max-w-7xl">
                <h2 className="text-3xl font-bold mb-12 flex items-center gap-3">
                    <Zap className="text-primary" /> Implementation Tools
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {tools.map((tool, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="group bg-card border border-border rounded-2xl overflow-hidden hover:border-primary/50 hover:shadow-xl transition-all duration-300 flex flex-col"
                        >
                            <div className="p-8 flex-grow">
                                <div className="w-14 h-14 rounded-xl bg-secondary flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                                    <tool.icon size={28} />
                                </div>

                                <div className="flex items-center gap-2 mb-3">
                                    <span className="text-xs font-bold uppercase tracking-wider text-primary bg-primary/5 px-2 py-1 rounded">
                                        {tool.category}
                                    </span>
                                    <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground border border-border px-2 py-1 rounded">
                                        {tool.fileType}
                                    </span>
                                </div>

                                <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
                                    {tool.title}
                                </h3>
                                <p className="text-muted-foreground leading-relaxed">
                                    {tool.description}
                                </p>
                            </div>

                            <div className="p-6 pt-0 mt-auto">
                                <button
                                    onClick={() => handleDownload(tool.title)}
                                    className="w-full py-3 rounded-lg border border-border font-bold hover:bg-primary hover:text-white hover:border-primary transition-colors flex items-center justify-center gap-2"
                                >
                                    <Download size={18} /> Download Now
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* FAQ / INFO */}
            <section className="py-20 px-4 bg-secondary/30 border-t border-border/50">
                <div className="container mx-auto max-w-4xl text-center">
                    <h2 className="text-3xl font-bold mb-6">Why use our frameworks?</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 text-left">
                        {[
                            { title: "Battle-Tested", desc: "These aren't theories. They are the exact sheets and docs we use for clients." },
                            { title: "Time-Saving", desc: "Skip the setup time and jump straight to analysis and execution." },
                            { title: "Standardized", desc: "Ensure your whole team uses the same metrics and definitions." }
                        ].map((item, i) => (
                            <div key={i} className="flex flex-col gap-3">
                                <div className="flex items-center gap-2 font-bold text-lg">
                                    <div className="w-2 h-2 rounded-full bg-primary" /> {item.title}
                                </div>
                                <p className="text-muted-foreground">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

        </div>
    );
}
