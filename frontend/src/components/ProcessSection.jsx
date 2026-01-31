import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export function ProcessSection() {
    const containerRef = useRef(null);
    const isInView = useInView(containerRef, { once: true, margin: "-100px" });

    const steps = [
        {
            id: "01",
            title: "Strategy & Discovery",
            description: "Deep-dive analysis, competitive research, audience insights, and custom growth roadmap."
        },
        {
            id: "02",
            title: "Campaign Execution",
            description: "Launch integrated campaigns across channels with precise targeting and creative excellence."
        },
        {
            id: "03",
            title: "Data & Optimization",
            description: "Continuous testing, performance tracking, and data-driven refinements for maximum ROI."
        },
        {
            id: "04",
            title: "Scale & Growth",
            description: "Expand winning strategies, enter new channels, and compound results systematically."
        }
    ];

    return (
        <section ref={containerRef} className="py-24 bg-background text-foreground overflow-hidden relative transition-colors duration-300">
            <div className="container mx-auto px-6 lg:px-12 relative z-10">

                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 border-b border-border pb-8">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.6 }}
                        className="text-4xl md:text-6xl font-bold tracking-tight"
                    >
                        How We Drive Growth
                    </motion.h2>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="font-mono text-sm text-muted-foreground tracking-widest text-right hidden md:block"
                    >
            // STRATEGY // EXECUTION //<br /> OPTIMIZATION // SCALE
                    </motion.div>
                </div>

                {/* Steps Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-l border-border">
                    {steps.map((step, index) => (
                        <motion.div
                            key={step.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.5, delay: 0.3 + (index * 0.1) }}
                            className="group relative border-r border-b border-border p-8 min-h-[320px] flex flex-col justify-between hover:bg-muted/50 transition-colors duration-300"
                        >
                            {/* Background Step Number */}
                            <span
                                className="absolute top-6 right-6 text-[96px] font-black tracking-tight text-muted/20 
                                         group-hover:text-red-500/10 transition-colors duration-500 pointer-events-none"
                            >
                                {step.id}
                            </span>

                            {/* Shine Hover Effect */}
                            <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                            {/* Red Line Animation */}
                            <div className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-red-600 to-red-400 w-0 
                                            group-hover:w-full transition-all duration-300 ease-out" />

                            <div>
                                <h3 className="text-2xl font-bold mb-4 group-hover:text-red-500 transition-colors duration-200">
                                    {step.title}
                                </h3>
                            </div>

                            <p className="text-muted-foreground text-sm leading-relaxed">
                                {step.description}
                            </p>

                            {/* Hover Glow */}
                            <div className="absolute inset-0 rounded-none opacity-0 group-hover:opacity-100 
                                            transition-opacity duration-500 pointer-events-none"
                                style={{
                                    boxShadow: "0 0 80px rgba(239,68,68,0.08)"
                                }}
                            />
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
}
