import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, useScroll, useSpring } from 'framer-motion';
import { ArrowLeft, Calendar, User, Clock, Share2, Facebook, Twitter, Linkedin, Link as LinkIcon } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { BLOG_CONTENT } from '../data/blog_content';

export function BlogDetail() {
    const { id } = useParams();
    const blog = BLOG_CONTENT[id];
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [id]);

    if (!blog) {
        return (
            <div className="pt-32 pb-20 px-4 min-h-screen container mx-auto text-center flex flex-col items-center justify-center">
                <h1 className="text-4xl font-bold mb-6">Blog Post Not Found</h1>
                <p className="text-muted-foreground mb-8">The blog post you are looking for does not exist.</p>
                <Link to="/resources/blogs" className="text-primary hover:underline flex items-center gap-2">
                    <ArrowLeft size={16} /> Back to Blogs
                </Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary selection:text-white">
            {/* Reading Progress Bar */}
            <motion.div
                className="fixed top-0 left-0 right-0 h-1 bg-primary z-50 origin-[0%]"
                style={{ scaleX }}
            />

            {/* HERO SECTION */}
            <header className="pt-32 md:pt-40 pb-16 px-6 relative overflow-hidden text-foreground">
                <div className="absolute inset-0 bg-mesh opacity-10 dark:opacity-30 -z-10" />

                <div className="container mx-auto max-w-4xl">
                    <Link to="/resources/blogs" className="text-muted-foreground hover:text-primary mb-12 inline-flex items-center gap-2 font-medium transition-colors group">
                        <span className="bg-primary/10 p-2 rounded-full group-hover:bg-primary group-hover:text-white transition-all">
                            <ArrowLeft size={16} />
                        </span>
                        Back to Insights
                    </Link>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <h1 className="text-4xl md:text-5xl lg:text-7xl font-extrabold mb-8 leading-[1.1] tracking-tight">
                            {blog.title}
                        </h1>

                        <div className="flex flex-wrap items-center gap-8 text-muted-foreground font-medium">
                            <div className="flex items-center gap-2.5">
                                <span className="bg-muted-foreground/10 p-1.5 rounded-md">
                                    <Calendar size={14} />
                                </span>
                                <span>{blog.date}</span>
                            </div>
                            <div className="flex items-center gap-2.5">
                                <span className="bg-muted-foreground/10 p-1.5 rounded-md">
                                    <User size={14} />
                                </span>
                                <span>By Fabulous Editorial</span>
                            </div>
                            <div className="flex items-center gap-2.5 text-primary">
                                <span className="bg-primary/10 p-1.5 rounded-md">
                                    <Clock size={14} />
                                </span>
                                <span>2 min read</span>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </header>

            <main className="pb-24 px-6 container mx-auto">
                <div className="max-w-4xl mx-auto">
                    {blog.mainImage && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.98 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8 }}
                            className="rounded-[2.5rem] overflow-hidden mb-16 shadow-2xl border border-border/50"
                        >
                            <img
                                src={blog.mainImage}
                                alt={blog.title}
                                className="w-full h-auto max-h-[600px] object-cover hover:scale-105 transition-transform duration-[2s]"
                            />
                        </motion.div>
                    )}

                    <div className="flex flex-col lg:flex-row gap-16 relative">
                        {/* Sidebar */}
                        <aside className="lg:w-16 flex lg:flex-col items-center gap-6 sticky top-32 h-fit">
                            <p className="hidden lg:block text-[10px] uppercase font-bold tracking-[0.2em] -rotate-90 origin-center whitespace-nowrap mb-8 text-muted-foreground">Share Article</p>
                            {[Twitter, Facebook, Linkedin, LinkIcon].map((Icon, i) => (
                                <button key={i} className="w-12 h-12 rounded-2xl bg-muted/30 flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-white transition-all transform hover:-translate-y-1 shadow-sm border border-border">
                                    <Icon size={18} />
                                </button>
                            ))}
                        </aside>

                        {/* Article Content */}
                        <motion.article
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.3 }}
                            className="flex-grow prose prose-xl max-w-none dark:prose-invert"
                        >
                            <ReactMarkdown
                                remarkPlugins={[remarkGfm]}
                                components={{
                                    h1: ({ node, ...props }) => <h1 className="text-4xl md:text-5xl font-extrabold mb-8 mt-12 text-foreground tracking-tight" {...props} />,
                                    h2: ({ node, ...props }) => <h2 className="text-3xl md:text-4xl font-bold mb-6 mt-16 text-foreground tracking-tight border-b border-border pb-4" {...props} />,
                                    h3: ({ node, ...props }) => <h3 className="text-2xl font-bold mb-4 mt-12 text-foreground" {...props} />,
                                    p: ({ node, ...props }) => <p className="text-lg md:text-xl leading-relaxed text-muted-foreground mb-8 font-normal" {...props} />,
                                    strong: ({ node, ...props }) => <strong className="font-extrabold text-foreground" {...props} />,
                                    ul: ({ node, ...props }) => <ul className="list-disc pl-8 mb-8 space-y-4 text-muted-foreground" {...props} />,
                                    ol: ({ node, ...props }) => <ol className="list-decimal pl-8 mb-8 space-y-4 text-muted-foreground" {...props} />,
                                    li: ({ node, ...props }) => <li className="pl-2" {...props} />,
                                    img: ({ node, ...props }) => (
                                        <div className="my-16 rounded-3xl overflow-hidden shadow-2xl border border-border">
                                            <img className="w-full h-auto" {...props} />
                                        </div>
                                    ),
                                    blockquote: ({ node, ...props }) => (
                                        <blockquote className="border-l-4 border-primary bg-primary/5 p-8 my-12 rounded-r-3xl italic text-xl text-muted-foreground font-medium" {...props} />
                                    ),
                                    hr: () => <hr className="my-16 border-border" />,
                                }}
                            >
                                {blog.content}
                            </ReactMarkdown>
                        </motion.article>
                    </div>

                    {/* Footer Call to Action */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mt-24 p-12 rounded-[2rem] bg-gradient-to-br from-primary/20 via-primary/5 to-transparent border border-primary/20 text-center relative overflow-hidden group shadow-xl shadow-primary/5 dark:shadow-none"
                    >
                        <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                        <h3 className="text-3xl font-bold mb-4">Interested in expanding your digital horizons?</h3>
                        <p className="text-muted-foreground mb-8 max-w-xl mx-auto">Our growth experts are ready to curate a bespoke strategy for your brand Innovators are just a click away.</p>
                        <Link
                            to="/contact"
                            className="inline-flex items-center gap-2 bg-primary text-white px-10 py-4 rounded-full font-bold hover:scale-105 transition-all shadow-xl shadow-primary/20"
                        >
                            Speak with a Growth Maestro
                        </Link>
                    </motion.div>
                </div>
            </main>
        </div>
    );
}
