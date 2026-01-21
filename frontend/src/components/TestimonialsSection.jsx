import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
    {
        id: 1,
        name: 'Sarah Johnson',
        role: 'CMO',
        company: 'TechFlow Inc.',
        image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face',
        content: 'Fabulous Media transformed our digital presence completely. Our lead generation increased by 340% within just 6 months. Their strategic approach and dedication to results is unmatched.',
        rating: 5,
        metrics: { increase: '340%', metric: 'Lead Generation' }
    },
    {
        id: 2,
        name: 'Michael Chen',
        role: 'Founder & CEO',
        company: 'StartupXYZ',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
        content: 'Working with Fabulous Media was a game-changer for our startup. They helped us build a brand that resonates and marketing that converts. Highly recommend their services!',
        rating: 5,
        metrics: { increase: '5x', metric: 'Revenue Growth' }
    },
    {
        id: 3,
        name: 'Emily Rodriguez',
        role: 'Marketing Director',
        company: 'E-Commerce Plus',
        image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
        content: 'The ROI we ve seen from our partnership with Fabulous Media has been incredible. Their data-driven approach to performance marketing delivers consistent results month after month.',
        rating: 5,
        metrics: { increase: '280%', metric: 'ROAS Improvement' }
    }
];

export default function TestimonialsSection() {
    const [activeIndex, setActiveIndex] = useState(0);
    const [direction, setDirection] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setDirection(1);
            setActiveIndex((prev) => (prev + 1) % testimonials.length);
        }, 6000);
        return () => clearInterval(timer);
    }, []);

    const navigate = (dir) => {
        setDirection(dir);
        setActiveIndex((prev) => {
            if (dir === 1) return (prev + 1) % testimonials.length;
            return prev === 0 ? testimonials.length - 1 : prev - 1;
        });
    };

    const variants = {
        enter: (direction) => ({
            x: direction > 0 ? 200 : -200,
            opacity: 0
        }),
        center: {
            x: 0,
            opacity: 1
        },
        exit: (direction) => ({
            x: direction < 0 ? 200 : -200,
            opacity: 0
        })
    };

    return (
        <section className="py-32 bg-background dark:bg-[#0A0A0A] relative overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0">
                <div className="absolute bottom-0 left-1/4 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[150px]" />
            </div>

            <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <span className="text-primary text-sm font-medium tracking-wider uppercase mb-4 block">
                        Testimonials
                    </span>
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground dark:text-white mb-6">
                        What Our Clients Say
                    </h2>
                </motion.div>

                {/* Testimonial Card */}
                <div className="max-w-4xl mx-auto">
                    <div className="relative min-h-[400px] flex items-center">
                        <AnimatePresence mode="wait" custom={direction}>
                            <motion.div
                                key={activeIndex}
                                custom={direction}
                                variants={variants}
                                initial="enter"
                                animate="center"
                                exit="exit"
                                transition={{ duration: 0.5, ease: 'easeInOut' }}
                                className="absolute inset-0"
                            >
                                <div className="bg-gradient-to-br from-card/5 to-transparent border border-border dark:border-white/10 rounded-3xl p-8 lg:p-12">
                                    {/* Quote Icon */}
                                    <Quote className="w-12 h-12 text-primary/30 mb-6" />

                                    {/* Content */}
                                    <p className="text-xl lg:text-2xl text-foreground dark:text-gray-300 leading-relaxed mb-8">
                                        "{testimonials[activeIndex].content}"
                                    </p>

                                    {/* Rating */}
                                    <div className="flex gap-1 mb-6">
                                        {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                                            <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                                        ))}
                                    </div>

                                    <div className="flex items-center justify-between flex-wrap gap-6">
                                        {/* Author */}
                                        <div className="flex items-center gap-4">
                                            <img
                                                src={testimonials[activeIndex].image}
                                                alt={testimonials[activeIndex].name}
                                                className="w-14 h-14 rounded-full object-cover border-2 border-[#FF0055]/30"
                                            />
                                            <div>
                                                <h4 className="text-foreground dark:text-white font-semibold">
                                                    {testimonials[activeIndex].name}
                                                </h4>
                                                <p className="text-muted-foreground dark:text-gray-500 text-sm">
                                                    {testimonials[activeIndex].role}, {testimonials[activeIndex].company}
                                                </p>
                                            </div>
                                        </div>

                                        {/* Metric */}
                                        <div className="bg-primary/10 rounded-xl px-6 py-3 border border-primary/20">
                                            <div className="text-2xl font-bold text-primary">
                                                {testimonials[activeIndex].metrics.increase}
                                            </div>
                                            <div className="text-xs text-muted-foreground dark:text-gray-400">
                                                {testimonials[activeIndex].metrics.metric}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    {/* Navigation */}
                    <div className="flex items-center justify-center gap-4 mt-8">
                        <button
                            onClick={() => navigate(-1)}
                            className="w-12 h-12 rounded-full border border-border dark:border-white/10 flex items-center justify-center text-foreground dark:text-white hover:bg-muted dark:hover:bg-white/5 transition-colors"
                        >
                            <ChevronLeft className="w-5 h-5" />
                        </button>

                        <div className="flex gap-2">
                            {testimonials.map((_, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => {
                                        setDirection(idx > activeIndex ? 1 : -1);
                                        setActiveIndex(idx);
                                    }}
                                    className={`w-2 h-2 rounded-full transition-all ${
                                        idx === activeIndex 
                                            ? 'w-8 bg-primary' 
                                            : 'bg-muted dark:bg-white/20 hover:bg-muted-foreground/40 dark:hover:bg-white/40'
                                    }`}
                                />
                            ))}
                        </div>

                        <button
                            onClick={() => navigate(1)}
                            className="w-12 h-12 rounded-full border border-border dark:border-white/10 flex items-center justify-center text-foreground dark:text-white hover:bg-muted dark:hover:bg-white/5 transition-colors"
                        >
                            <ChevronRight className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
