import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Award, Globe, TrendingUp, Zap, CheckCircle, Layers } from 'lucide-react';

export function WhyUs() {
    const containerRef = useRef(null);
    const isInView = useInView(containerRef, { once: true, margin: "-100px" });

    const features = [
        {
            title: "17+ Years",
            subtitle: "Of Digital Excellence",
            icon: <Award className="w-6 h-6 text-primary" />,
            description: "Established in 2008, we've evolved with the digital landscape.",
            colSpan: "col-span-1 md:col-span-1",
            bg: "bg-primary/5 dark:bg-primary/10",
        },
        {
            title: "360° Marketing Agency",
            subtitle: "Integrated Solutions",
            icon: <Layers className="w-8 h-8 text-primary-foreground dark:text-white" />,
            description: "From strategy to execution, we cover every angle of your digital growth. SEO, PPC, Content, Development - All in one place.",
            colSpan: "col-span-1 md:col-span-2",
            bg: "bg-primary text-primary-foreground",
            highlight: true
        },
        {
            title: "Global Presence",
            subtitle: "India • USA • UK • UAE",
            icon: <Globe className="w-6 h-6 text-foreground" />,
            description: "Local expertise with international standards.",
            colSpan: "col-span-1",
            bg: "bg-muted/50 dark:bg-white/5"
        },
        {
            title: "Data-Driven ROI",
            subtitle: "Measurable Results",
            icon: <TrendingUp className="w-6 h-6 text-foreground" />,
            description: "We don't just guess. We track, analyze, and optimize for maximum returns.",
            colSpan: "col-span-1",
            bg: "bg-muted/50 dark:bg-white/5"
        },
        {
            title: "Award Winning",
            subtitle: "Industry Recognized",
            icon: <Zap className="w-6 h-6 text-primary" />,
            description: "Consistently delivering brilliance that gets noticed.",
            colSpan: "col-span-1",
            bg: "bg-primary/5 dark:bg-primary/10"
        }
    ];

    return (
        <section ref={containerRef} className="py-24 bg-background relative overflow-hidden transition-colors duration-300">
            <div className="container mx-auto px-6 md:px-12 relative z-10">

                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2
                        className="text-lg md:text-xl font-black tracking-[0.32em] uppercase mb-6 text-primary"
                    >
                        WHY CHOOSE US
                    </h2>
                    <h3 className="text-4xl md:text-5xl font-black text-foreground tracking-tight">
                        The Agile Growth Engine
                    </h3>
                </motion.div>

                {/* Bento Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
                    {features.map((feature, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                            className={`${feature.colSpan} group relative overflow-hidden rounded-3xl border border-border dark:border-white/10 p-8 hover:border-primary/50 transition-all duration-500 hover:shadow-lg ${feature.highlight ? 'bg-primary' : 'bg-card'}`}
                        >
                            {/* Background Overlay */}
                            <div className={`absolute inset-0 transition-opacity duration-300 ${feature.highlight ? 'opacity-100' : 'opacity-100'} ${feature.bg}`} />

                            <div className="relative z-10 flex flex-col h-full">
                                <div className={`mb-6 w-12 h-12 rounded-2xl flex items-center justify-center border backdrop-blur-md ${feature.highlight ? 'bg-white/20 border-white/20' : 'bg-secondary border-border'}`}>
                                    {feature.icon}
                                </div>

                                <h4 className={`text-2xl font-bold mb-2 ${feature.highlight ? 'text-primary-foreground' : 'text-foreground'}`}>
                                    {feature.title}
                                </h4>
                                <p className={`text-xs font-bold uppercase tracking-wider mb-4 ${feature.highlight ? 'text-primary-foreground/80' : 'text-muted-foreground'}`}>
                                    {feature.subtitle}
                                </p>
                                <p className={`text-sm leading-relaxed max-w-sm ${feature.highlight ? 'text-primary-foreground/90' : 'text-muted-foreground'}`}>
                                    {feature.description}
                                </p>

                                {feature.highlight && (
                                    <div className="mt-8 flex gap-2 flex-wrap">
                                        {['Strategy', 'Creative', 'Tech', 'Growth'].map((tag) => (
                                            <span key={tag} className="px-3 py-1 rounded-full text-[10px] font-bold bg-white/20 text-white border border-white/20">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
}
