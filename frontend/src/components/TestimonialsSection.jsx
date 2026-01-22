import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star, Quote, CheckCircle2 } from 'lucide-react';

const testimonials = [
    {
        id: 1,
        content: "Fabulous Media transformed our digital presence completely. Their strategic approach to SEO and content marketing resulted in a 300% increase in organic traffic within just 6 months. Truly a partner in growth.",
        author: "Rajesh Kumar",
        role: "CMO, Asian Paints",
        rating: 5,
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200&h=200",
        verified: true
    },
    {
        id: 2,
        content: "The team's creativity and technical expertise are unmatched. They delivered a website that not only looks stunning but performs exceptionally well. Our conversion rates have doubled since the launch.",
        author: "Sarah Jenkins",
        role: "Director, TechFlow Solutions",
        rating: 5,
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200&h=200",
        verified: true
    },
    {
        id: 3,
        content: "We've worked with several agencies, but Fabulous Media stands out for their transparency and results-driven mindset. Their PPC campaigns have given us the highest ROI we've ever seen.",
        author: "Amit Patel",
        role: "Founder, Urban Living",
        rating: 5,
        image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200&h=200",
        verified: true
    }
];

const variants = {
    enter: (direction) => ({
        x: direction > 0 ? 100 : -100,
        opacity: 0,
        scale: 0.95
    }),
    center: {
        zIndex: 1,
        x: 0,
        opacity: 1,
        scale: 1
    },
    exit: (direction) => ({
        zIndex: 0,
        x: direction < 0 ? 100 : -100,
        opacity: 0,
        scale: 0.95
    })
};

export default function TestimonialsSection() {
    const [[activeIndex, direction], setActiveIndex] = useState([0, 0]);

    const paginate = (newDirection) => {
        let nextIndex = activeIndex + newDirection;
        if (nextIndex < 0) nextIndex = testimonials.length - 1;
        if (nextIndex >= testimonials.length) nextIndex = 0;
        setActiveIndex([nextIndex, newDirection]);
    };

    const currentTestimonial = testimonials[activeIndex];

    return (
        <section className="py-32 bg-background relative overflow-hidden">
            {/* Background Gradients */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-[20%] right-[10%] w-[500px] h-[500px] rounded-full blur-[120px]"
                     style={{ background: "rgba(255,30,30,0.06)" }} />
                <div className="absolute bottom-[10%] left-[10%] w-[400px] h-[400px] bg-blue-500/5 rounded-full blur-[100px]" />
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center mb-20">
                    <h2
                      className="text-2xl md:text-3xl font-extrabold uppercase mb-8 tracking-[0.2em] font-serif text-red-700 dark:text-red-500"
                      style={{ textShadow: "0 1px 2px rgba(0,0,0,0.08)" }}
                    >
                      CLIENT STORIES
                    </h2>
                    <h3 className="text-3xl md:text-5xl font-black text-gray-900 dark:text-white">
                        Results That Speak
                    </h3>
                </div>

                <div className="max-w-5xl mx-auto">
                    <div className="relative min-h-[450px] md:min-h-[400px] flex items-center">
                        <AnimatePresence mode="wait" custom={direction}>
                            <motion.div
                                key={activeIndex}
                                custom={direction}
                                variants={variants}
                                initial="enter"
                                animate="center"
                                exit="exit"
                                transition={{ duration: 0.5, ease: 'easeInOut' }}
                                className="absolute inset-0 w-full"
                            >
                                <div className="glass-panel border border-white/20 dark:border-white/5 rounded-3xl p-8 md:p-12 relative shadow-2xl">
                                    {/* Decorative Quote Icon */}
                                    <div
                                      className="absolute -top-6 -left-6 md:-top-10 md:-left-10 text-white p-4 md:p-6 rounded-3xl shadow-lg rotate-12"
                                      style={{ background: "#ff1e1e" }}
                                    >
                                        <Quote className="w-8 h-8 md:w-10 md:h-10 fill-current" />
                                    </div>

                                    <div className="flex flex-col md:flex-row gap-8 md:gap-12 items-center">
                                        {/* Image & Info */}
                                        <div className="shrink-0 text-center md:text-left">
                                            <div className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden border-4 border-white/50 dark:border-white/10 mx-auto md:mx-0 shadow-lg mb-4">
                                                <img src={currentTestimonial.image} alt={currentTestimonial.author} className="w-full h-full object-cover" />
                                            </div>
                                            <h4 className="text-xl font-bold text-foreground dark:text-white mb-1 flex items-center justify-center md:justify-start gap-2">
                                                {currentTestimonial.author}
                                                {currentTestimonial.verified && (
                                                    <CheckCircle2 className="w-4 h-4 text-blue-500" />
                                                )}
                                            </h4>
                                            <p
                                              className="text-sm font-medium mb-3"
                                              style={{ color: "#ff1e1e" }}
                                            >
                                              {currentTestimonial.role}
                                            </p>
                                            <div className="flex text-yellow-500 justify-center md:justify-start gap-1">
                                                {[...Array(currentTestimonial.rating)].map((_, i) => (
                                                    <Star key={i} className="w-4 h-4 fill-current" />
                                                ))}
                                            </div>
                                        </div>

                                        {/* Divider (Mobile hidden) */}
                                        <div className="hidden md:block w-px h-48 bg-gradient-to-b from-transparent via-border to-transparent" />

                                        {/* Content */}
                                        <div className="text-center md:text-left">
                                            <p className="text-xl md:text-2xl leading-relaxed text-muted-foreground italic">
                                                "{currentTestimonial.content}"
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    {/* Navigation */}
                    <div className="flex justify-center gap-4 mt-12">
                        <button
                            onClick={() => paginate(-1)}
                            className="w-12 h-12 rounded-full glass-panel border border-white/20 hover:text-white flex items-center justify-center transition-all duration-300 group"
                            style={{ background: "transparent" }}
                            onMouseEnter={(e) => (e.currentTarget.style.background = "#ff1e1e")}
                            onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                        >
                            <ChevronLeft className="w-6 h-6 group-hover:-translate-x-1 transition-transform" />
                        </button>

                        <div className="flex items-center gap-2">
                            {testimonials.map((_, i) => (
                                <button
                                    key={i}
                                    onClick={() => {
                                        const dir = i > activeIndex ? 1 : -1;
                                        setActiveIndex([i, dir]);
                                    }}
                                    className={`w-3 h-3 rounded-full transition-all duration-300 ${i === activeIndex ? 'w-8' : ''}`}
                                    style={{
                                      background:
                                        i === activeIndex
                                          ? "#ff1e1e"
                                          : "rgba(255,30,30,0.3)"
                                    }}
                                />
                            ))}
                        </div>

                        <button
                            onClick={() => paginate(1)}
                            className="w-12 h-12 rounded-full glass-panel border border-white/20 hover:text-white flex items-center justify-center transition-all duration-300 group"
                            style={{ background: "transparent" }}
                            onMouseEnter={(e) => (e.currentTarget.style.background = "#ff1e1e")}
                            onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                        >
                            <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>

                </div>
            </div>
        </section>
    );
}
