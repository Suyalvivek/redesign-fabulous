import React from 'react';
import { motion } from "framer-motion";
import { NAV_LINKS } from '../data/navigation';
import { Target, Rocket, Heart, Trophy, ArrowRight } from "lucide-react";

export function AboutUs() {
    const values = [
        {
            icon: <Target className="w-6 h-6 text-red-500" />,
            title: "Data-Driven Strategy",
            desc: "We don't guess; we analyze. Every decision is backed by cold, hard data to ensure maximum ROI."
        },
        {
            icon: <Rocket className="w-6 h-6 text-purple-500" />,
            title: "Radical Innovation",
            desc: "The digital landscape shifts daily. We stay ahead by constant experimentation and early tech adoption."
        },
        {
            icon: <Heart className="w-6 h-6 text-pink-500" />,
            title: "Client Partnership",
            desc: "We aren't just a vendor; we are an extension of your team, deeply invested in your long-term success."
        },
        {
            icon: <Trophy className="w-6 h-6 text-amber-500" />,
            title: "Obsession with Results",
            desc: "Traffic is a vanity metric. We focus on what matters: conversions, revenue, and sustainable growth."
        }
    ];

    return (
        <div className="pt-32 pb-20 px-4 min-h-screen bg-background text-foreground transition-colors duration-300">
            <div className="container mx-auto">
                {/* Hero section */}
                <div className="max-w-4xl mb-24">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl md:text-7xl font-bold mb-8 tracking-tighter"
                    >
                        We Engineer <span className="bg-gradient-to-r from-red-500 to-purple-600 bg-clip-text text-transparent">Unstoppable</span> Growth
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-xl md:text-2xl text-muted-foreground leading-relaxed"
                    >
                        Fabulous Media is a 360° growth agency that blends performance marketing,
                        cutting-edge technology, and creative storytelling to transform brands into industry leaders.
                        With over 17 years of experience, we've mastered the art of predictable scaling.
                    </motion.p>
                </div>

                {/* Mission & Vision */}
                <div className="grid md:grid-cols-2 gap-16 mb-24 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                    >
                        <h2 className="text-3xl font-bold mb-6">Our DNA</h2>
                        <div className="space-y-6 text-muted-foreground text-lg">
                            <p>
                                Founded in 2008, Fabulous Media was born out of a simple realization:
                                most agencies focus on aesthetics, forgetting that business is built on revenue.
                                We decided to do things differently.
                            </p>
                            <p>
                                We built an ecosystem where designers work alongside data scientists,
                                and developers collaborate with performance marketers. This synergy
                                allows us to build brand experiences that aren't just beautiful—they're functional.
                            </p>
                            <p>
                                Today, we manage over 1000+ brands globally, helping them navigate
                                the complexities of the digital-first world with precision and creativity.
                            </p>
                        </div>
                    </motion.div>
                    <div className="relative">
                        <div className="absolute inset-0 bg-gradient-to-br from-red-500/20 to-purple-600/20 rounded-3xl blur-3xl" />
                        <div className="relative aspect-video rounded-3xl overflow-hidden border border-border bg-card/50 backdrop-blur-sm flex items-center justify-center">
                            <Rocket className="w-20 h-20 text-muted-foreground/20 animate-pulse" />
                            <div className="absolute bottom-6 left-6 right-6">
                                <p className="text-sm font-mono text-red-500 uppercase tracking-widest">Est. 2008</p>
                                <p className="text-xl font-bold text-foreground">17 Years of Digital Excellence</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Values */}
                <div className="mb-24">
                    <h2 className="text-3xl font-bold mb-12 text-center underline decoration-red-600 underline-offset-8">Our Core Principles</h2>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {values.map((v, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className="p-8 rounded-2xl border border-border bg-card hover:bg-muted/50 transition-colors"
                            >
                                <div className="mb-6">{v.icon}</div>
                                <h3 className="text-xl font-bold mb-3">{v.title}</h3>
                                <p className="text-muted-foreground font-medium leading-relaxed">{v.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* CTA / Navigation */}
                <div className="p-12 rounded-3xl bg-gradient-to-br from-red-600 to-purple-700 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold mb-6 italic">Ready to make your brand fabulous?</h2>
                    <p className="text-white/80 text-lg mb-10 max-w-2xl mx-auto">
                        Join the hundreds of brands that have achieved record growth by partnering with us.
                    </p>
                    <div className="flex flex-wrap justify-center gap-6">
                        {NAV_LINKS.ABOUT.map(item => (
                            <button
                                key={item}
                                className="group flex items-center gap-2 px-6 py-3 rounded-full bg-black/20 backdrop-blur-md border border-white/20 hover:bg-white/10 transition-all font-bold"
                            >
                                {item} <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
