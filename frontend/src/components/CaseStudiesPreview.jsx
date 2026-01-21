import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Button } from "./ui/button";

const caseStudies = [
    {
        id: 1,
        title: 'E-Commerce Revenue Explosion',
        client: 'FashionHub',
        category: 'Performance Marketing',
        image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=600&fit=crop',
        stats: { label: 'Revenue Increase', value: '420%' },
        color: '#FF0055'
    },
    {
        id: 2,
        title: 'SaaS Lead Generation',
        client: 'CloudTech Solutions',
        category: 'Growth Strategy',
        image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop',
        stats: { label: 'Qualified Leads', value: '3x' },
        color: '#6366F1'
    },
    {
        id: 3,
        title: 'Brand Transformation',
        client: 'Wellness Co.',
        category: 'Branding & Creative',
        image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&h=600&fit=crop',
        stats: { label: 'Brand Awareness', value: '+250%' },
        color: '#10B981'
    }
];

export default function CaseStudiesPreview() {
    return (
        <section className="py-32 bg-background dark:bg-[#0F0F0F] relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16"
                >
                    <div>
                        <span className="text-primary text-sm font-medium tracking-wider uppercase mb-4 block">
                            Case Studies
                        </span>
                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground dark:text-white">
                            Results That<br />
                            <span className="bg-gradient-to-r from-primary to-red-800 bg-clip-text text-transparent">
                                Speak Volumes
                            </span>
                        </h2>
                    </div>
                    <Link to={'/case-studies'}>
                        <Button 
                            variant="outline" 
                            className="border-border dark:border-white/20 text-foreground dark:text-white hover:bg-muted dark:hover:bg-white/5 rounded-full"
                        >
                            View All Cases
                            <ArrowUpRight className="ml-2 w-4 h-4" />
                        </Button>
                    </Link>
                </motion.div>

                {/* Case Studies Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {caseStudies.map((study, idx) => (
                        <motion.div
                            key={study.id}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.15 }}
                        >
                            <Link to={'/case-studies'}>
                                <div className="group relative bg-card dark:bg-[#141414] rounded-3xl overflow-hidden border border-border dark:border-white/5 hover:border-primary/50 dark:hover:border-white/10 transition-all duration-500">
                                    {/* Image */}
                                    <div className="relative h-64 overflow-hidden">
                                        <img
                                            src={study.image}
                                            alt={study.title}
                                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-card dark:from-[#141414] to-transparent" />
                                        
                                        {/* Category Badge */}
                                        <div className="absolute top-4 left-4">
                                            <span 
                                                className="px-3 py-1 text-xs font-medium text-white rounded-full"
                                                style={{ backgroundColor: `${study.color}30`, border: `1px solid ${study.color}50` }}
                                            >
                                                {study.category}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Content */}
                                    <div className="p-6">
                                        <p className="text-muted-foreground text-sm mb-2">{study.client}</p>
                                        <h3 className="text-xl font-bold text-foreground dark:text-white mb-4 group-hover:text-primary transition-colors">
                                            {study.title}
                                        </h3>

                                        {/* Stats */}
                                        <div className="flex items-center justify-between pt-4 border-t border-border dark:border-white/5">
                                            <div>
                                                <p className="text-3xl font-bold" style={{ color: study.color }}>
                                                    {study.stats.value}
                                                </p>
                                                <p className="text-xs text-muted-foreground">{study.stats.label}</p>
                                            </div>
                                            <div className="w-10 h-10 rounded-full bg-secondary dark:bg-white/5 flex items-center justify-center group-hover:bg-primary transition-colors">
                                                <ArrowUpRight className="w-5 h-5 text-white" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}