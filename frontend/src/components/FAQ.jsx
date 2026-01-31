import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

const faqs = [
    {
        question: "How do we start working together?",
        answer: "We begin with a strategic discovery call to understand your brand, goals, and market. From there, we craft a tailored roadmap. Once approved, our team hits the ground running with rapid execution."
    },
    {
        question: "What industries do you specialize in?",
        answer: "We have deep expertise in Healthcare, Real Estate, E-commerce, Education, and FinTech. However, our growth frameworks are adaptable to any sector looking for aggressive digital expansion."
    },
    {
        question: "What is your typical timeline for results?",
        answer: "While every campaign is unique, we typically see initial traction within 30-60 days. SEO and organic growth strategies compound over 3-6 months, while PPC and Social Ads can deliver immediate lead flow."
    },
    {
        question: "Do you offer custom packages?",
        answer: "Yes. We don't believe in cookie-cutter solutions. We build a scope of work that aligns perfectly with your budget and objectives."
    },
    {
        question: "Can you handle international markets?",
        answer: "Absolutely. We have successfully managed campaigns for clients in the USA, UK, UAE, and Australia, understanding the nuances of global digital landscapes."
    }
];

export function FAQ() {
    const [activeIndex, setActiveIndex] = useState(null);

    return (
        <section className="py-24 bg-background relative overflow-hidden">

            <div className="container mx-auto px-6 max-w-4xl relative z-10">
                <div className="text-center mb-20">
                    <h2
                        className="text-2xl md:text-3xl font-extrabold uppercase mb-8 tracking-[0.2em] font-serif text-red-600 dark:text-red-500"
                    >
                        COMMON QUESTIONS
                    </h2>
                    <h3 className="text-3xl md:text-5xl font-black text-foreground">
                        Everything You Need to Know
                    </h3>
                </div>

                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className={`rounded-2xl border transition-all duration-300 ${activeIndex === index
                                ? 'dark:bg-white/5 dark:border-white/10'
                                : 'bg-transparent border-gray-200 dark:border-white/5 hover:border-[rgba(255,30,30,0.4)]'
                                }`}
                            style={
                                activeIndex === index
                                    ? { background: "rgba(255,30,30,0.05)", borderColor: "rgba(255,30,30,0.3)" }
                                    : {}
                            }
                        >
                            <button
                                onClick={() => setActiveIndex(activeIndex === index ? null : index)}
                                className="flex items-center justify-between w-full p-6 text-left"
                            >
                                <span
                                    className={`text-lg font-bold transition-colors ${activeIndex === index ? '' : 'text-foreground'}`}
                                    style={activeIndex === index ? { color: "#ff1e1e" } : {}}
                                >
                                    {faq.question}
                                </span>
                                <span
                                    className={`p-2 rounded-full transition-colors ${activeIndex === index ? 'text-white' : 'bg-gray-100 dark:bg-white/10 text-gray-900 dark:text-white'}`}
                                    style={activeIndex === index ? { background: "#ff1e1e" } : {}}
                                >
                                    {activeIndex === index ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                                </span>
                            </button>

                            <AnimatePresence>
                                {activeIndex === index && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.3, ease: "easeInOut" }}
                                        className="overflow-hidden"
                                    >
                                        <div className="p-6 pt-0 text-muted-foreground leading-relaxed">
                                            {faq.answer}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-12 text-center">
                    <p className="text-muted-foreground mb-4">Still have questions?</p>
                    <a
                        href="#contact"
                        className="inline-flex items-center justify-center px-8 py-3 text-sm font-bold text-white rounded-full transition-colors"
                        style={{ background: "#ff1e1e" }}
                        onMouseEnter={(e) => (e.currentTarget.style.background = "#e61b1b")}
                        onMouseLeave={(e) => (e.currentTarget.style.background = "#ff1e1e")}
                    >
                        Contact Support
                    </a>
                </div>
            </div>
        </section>
    );
}
