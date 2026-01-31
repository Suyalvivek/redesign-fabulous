import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { NAV_LINKS } from '../data/navigation';
import { slugify } from '../utils/slugify';
import {
    GraduationCap,
    Car,
    HeartPulse,
    Gem,
    Sparkles,
    Building2,
    Users,
    ArrowRight
} from 'lucide-react';

const INDUSTRY_ICONS = {
    Education: GraduationCap,
    Automobile: Car,
    Health_Wellness: HeartPulse,
    Jewellery: Gem,
    Dermatology: Sparkles,
    Business: Building2,
    Life_Coach: Users
};

const INDUSTRY_DESCRIPTIONS = {
    Education: "Empowering institutions with digital enrollment strategies.",
    Automobile: "Driving leads and sales for automotive innovators.",
    Health_Wellness: "Holistic marketing for healthcare and wellness brands.",
    Jewellery: "Luxury positioning for timeless elegance.",
    Dermatology: "Clarity and trust for aesthetic medicine.",
    Business: "Scalable B2B solutions for enterprise growth.",
    Life_Coach: "Building personal brands that inspire change."
};

export function Industries() {
    return (
        <div className="min-h-screen bg-background pt-32 pb-20 px-4">
            <div className="container mx-auto max-w-7xl">

                {/* Header */}
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-6xl font-bold mb-6 tracking-tight"
                    >
                        Industries We <span className="text-primary">Transform</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-xl text-muted-foreground"
                    >
                        Deep vertical expertise tailored to the unique challenges of your sector.
                    </motion.p>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {Object.entries(NAV_LINKS.INDUSTRIES.categories).map(([category, items], index) => {
                        const Icon = INDUSTRY_ICONS[category] || Building2;
                        const description = INDUSTRY_DESCRIPTIONS[category] || "Specialized marketing solutions.";

                        return (
                            <motion.div
                                key={category}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <Link
                                    to={`/industries/${slugify(category)}`}
                                    className="group block h-full bg-card border border-border rounded-3xl p-8 hover:border-primary/50 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/5 flex flex-col"
                                >
                                    {/* Header */}
                                    <div className="mb-6 flex items-start justify-between">
                                        <div className="p-3 rounded-2xl bg-primary/10 text-primary group-hover:scale-110 transition-transform duration-300">
                                            <Icon size={32} />
                                        </div>
                                        <div className="w-8 h-8 rounded-full border border-border flex items-center justify-center text-muted-foreground group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-colors">
                                            <ArrowRight size={16} />
                                        </div>
                                    </div>

                                    {/* Title & Desc */}
                                    <div className="mb-8">
                                        <h2 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
                                            {category.replace('_', ' & ')}
                                        </h2>
                                        <p className="text-muted-foreground leading-relaxed">
                                            {description}
                                        </p>
                                    </div>

                                    {/* Divider */}
                                    <div className="h-px w-full bg-border/50 mb-6" />

                                    {/* Clients / Sub-items */}
                                    <div className="mt-auto">
                                        <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-4">
                                            Trusted By
                                        </p>
                                        <div className="flex flex-wrap gap-2">
                                            {items.length > 0 ? items.slice(0, 3).map((item) => (
                                                <span
                                                    key={item}
                                                    className="inline-flex items-center px-2.5 py-1 rounded-md bg-secondary text-secondary-foreground text-xs font-medium border border-border/50"
                                                >
                                                    {item}
                                                </span>
                                            )) : (
                                                <span className="text-sm text-muted-foreground italic">New Vertical</span>
                                            )}
                                            {items.length > 3 && (
                                                <span className="inline-flex items-center px-2.5 py-1 text-xs text-muted-foreground">
                                                    +{items.length - 3} more
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                </Link>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
