import React, { useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export function LegalPage({ title, content }) {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary selection:text-white">
            {/* HERO SECTION */}
            <header className="pt-32 md:pt-40 pb-16 px-6 relative overflow-hidden text-foreground">
                <div className="absolute inset-0 bg-mesh opacity-10 dark:opacity-30 -z-10" />

                <div className="container mx-auto max-w-4xl">
                    <Link to="/" className="text-muted-foreground hover:text-primary mb-12 inline-flex items-center gap-2 font-medium transition-colors group">
                        <span className="bg-primary/10 p-2 rounded-full group-hover:bg-primary group-hover:text-white transition-all">
                            <ArrowLeft size={16} />
                        </span>
                        Back to Home
                    </Link>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <h1 className="text-4xl md:text-5xl lg:text-7xl font-extrabold mb-4 leading-[1.1] tracking-tight">
                            {title}
                        </h1>
                        <p className="text-muted-foreground text-lg">Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
                    </motion.div>
                </div>
            </header>

            <main className="pb-24 px-6 container mx-auto">
                <div className="max-w-4xl mx-auto">
                    <motion.article
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3 }}
                        className="prose prose-xl dark:prose-invert max-w-none"
                    >
                        <ReactMarkdown
                            remarkPlugins={[remarkGfm]}
                            components={{
                                h1: ({ node, ...props }) => <h1 className="text-3xl md:text-4xl font-extrabold mb-8 mt-12 text-foreground tracking-tight" {...props} />,
                                h2: ({ node, ...props }) => <h2 className="text-2xl md:text-3xl font-bold mb-6 mt-16 text-foreground tracking-tight border-b border-border pb-4" {...props} />,
                                h3: ({ node, ...props }) => <h3 className="text-xl font-bold mb-4 mt-12 text-foreground" {...props} />,
                                p: ({ node, ...props }) => <p className="text-lg leading-relaxed text-muted-foreground mb-8 font-normal" {...props} />,
                                strong: ({ node, ...props }) => <strong className="font-extrabold text-foreground" {...props} />,
                                ul: ({ node, ...props }) => <ul className="list-disc pl-8 mb-8 space-y-4 text-muted-foreground" {...props} />,
                                ol: ({ node, ...props }) => <ol className="list-decimal pl-8 mb-8 space-y-4 text-muted-foreground" {...props} />,
                                li: ({ node, ...props }) => <li className="pl-2" {...props} />,
                                blockquote: ({ node, ...props }) => (
                                    <blockquote className="border-l-4 border-primary bg-primary/5 p-8 my-12 rounded-r-3xl italic text-lg text-muted-foreground font-medium" {...props} />
                                ),
                                hr: () => <hr className="my-16 border-border" />,
                            }}
                        >
                            {content}
                        </ReactMarkdown>
                    </motion.article>
                </div>
            </main>
        </div>
    );
}
