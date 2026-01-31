import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ExternalLink, BookOpen, Download, Wrench, Video, ArrowRight } from 'lucide-react';
import { RESOURCE_DETAILS } from '../data/resource_details';

export function ResourceCategory() {
    const { category } = useParams();

    // Normalize category to lowercase to ensure matching
    const normalizeCategory = (cat) => {
        if (!cat) return '';
        const lower = cat.toLowerCase();
        // Handle common singular/plural mismatches
        const map = {
            'blog': 'blogs',
            'tool': 'tools',
            'webinar': 'webinars',
            'case-study': 'case-studies',
            'whitepaper': 'whitepapers'
        };
        return map[lower] || lower;
    };

    const normalizedCategory = normalizeCategory(category);
    const data = RESOURCE_DETAILS[normalizedCategory];


    // Scroll to top on mount
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [category]);

    if (!data) {
        return (
            <div className="pt-32 pb-20 px-4 min-h-screen container mx-auto text-center flex flex-col items-center justify-center">
                <h1 className="text-4xl font-bold mb-6">Category Not Found</h1>
                <p className="text-muted-foreground mb-8">The resource category you are looking for does not exist.</p>
                <Link to="/resources" className="text-primary hover:underline flex items-center gap-2">
                    <ArrowLeft size={16} /> Back to Resources
                </Link>
            </div>
        );
    }

    const { title, description, resources } = data;

    const getIcon = (type) => {
        switch (type?.toLowerCase()) {
            case 'article': return <BookOpen size={20} />;
            case 'guide': return <BookOpen size={20} />;
            case 'pdf guide': return <Download size={20} />;
            case 'template': return <Download size={20} />;
            case 'tool': return <Wrench size={20} />;
            case 'calculator': return <Wrench size={20} />;
            case 'webinar': return <Video size={20} />;
            default: return <ExternalLink size={20} />;
        }
    };

    return (
        <div className="min-h-screen bg-background text-foreground font-sans">
            {/* HERO SECTION */}
            <div className="pt-40 pb-16 px-6 container mx-auto">
                <Link to="/resources" className="text-primary hover:underline mb-8 inline-flex items-center gap-2 font-medium">
                    <ArrowLeft size={16} /> Back to Resources
                </Link>

                <div className="max-w-4xl">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-6xl font-bold mb-6 capitalize leading-tight"
                    >
                        {title}
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-xl text-muted-foreground leading-relaxed max-w-2xl"
                    >
                        {description}
                    </motion.p>
                </div>
            </div>

            {/* RESOURCES GRID */}
            <div className="pb-24 px-6 container mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {resources.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group bg-card border border-border rounded-2xl p-6 hover:border-primary/50 transition-colors flex flex-col h-full shadow-sm hover:shadow-md"
                        >
                            <div className="flex justify-between items-start mb-4">
                                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary bg-primary/10 px-3 py-1 rounded-full">
                                    {getIcon(item.type)} {item.type}
                                </span>
                                {item.readTime && (
                                    <span className="text-xs text-muted-foreground font-medium">
                                        {item.readTime}
                                    </span>
                                )}
                            </div>

                            <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors leading-snug">
                                {item.title}
                            </h3>

                            <p className="text-muted-foreground text-sm mb-6 flex-grow">
                                {item.description}
                            </p>

                            <Link
                                to={item.link}
                                className="inline-flex items-center gap-2 text-sm font-bold text-foreground hover:text-primary transition-colors mt-auto"
                            >
                                Read More <ArrowRight size={14} />
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
}
