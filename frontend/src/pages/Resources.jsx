import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
    ArrowRight,
    BookOpen,
    Wrench,
    Video,
    Newspaper,
    TrendingUp,
    Search,
    Zap
} from 'lucide-react';
import { BLOG_CONTENT } from '../data/blog_content';

export function Resources() {

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const featuredResources = [
        {
            title: "Growth Playbooks",
            description: "Comprehensive strategic roadmaps to master customer acquisition and retention.",
            icon: BookOpen,
            image: "/images/resources/growth/playbook-cover.png",
            link: "/resources/growth",
            color: "text-blue-500",
            bg: "bg-blue-500/10",
            border: "hover:border-blue-500/50"
        },
        {
            title: "Tools Library",
            description: "Professional-grade calculators, templates, and spreadsheets for marketers.",
            icon: Wrench,
            image: "/images/resources/tools/toolkit-cover.png",
            link: "/resources/tools",
            color: "text-primary",
            bg: "bg-primary/10",
            border: "hover:border-primary/50"
        }
    ];

    // Convert BLOG_CONTENT object to array and get first 3 terms
    const latestBlogs = Object.entries(BLOG_CONTENT).slice(0, 3).map(([slug, blog]) => ({
        id: slug,
        ...blog
    }));

    return (
        <div className="min-h-screen bg-background text-foreground font-sans pt-20">

            {/* HERO SECTION */}
            <section className="relative py-20 px-4 overflow-hidden">
                <div className="absolute inset-0 bg-background -z-10" />
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] -z-10" />

                {/* Animated Grid Background */}
                <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.1] pointer-events-none"
                    style={{ backgroundImage: 'linear-gradient(currentColor 1px, transparent 1px), linear-gradient(90deg, currentColor 1px, transparent 1px)', backgroundSize: '60px 60px' }}
                />

                <div className="container mx-auto max-w-7xl relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 border border-primary/40 text-primary text-sm font-bold uppercase tracking-wider mb-6 backdrop-blur-sm">
                            <BookOpen size={14} /> Knowledge Base
                        </div>
                        <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight text-foreground">
                            The Growth <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-600">Archive</span>
                        </h1>
                        <p className="text-xl text-muted-foreground mb-8 leading-relaxed max-w-xl">
                            Access our vault of battle-tested playbooks, automated tools, and expert masterclasses. Designed to help you scale faster and smarter.
                        </p>

                        <button
                            onClick={() => document.getElementById('featured-resources').scrollIntoView({ behavior: 'smooth' })}
                            className="inline-flex items-center justify-center gap-2 bg-primary text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-primary/90 transition-all hover:scale-105 shadow-lg shadow-primary/25"
                        >
                            Start Exploring <ArrowRight size={22} />
                        </button>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, rotateY: -20 }}
                        animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="relative lg:h-[600px] flex items-center justify-center"
                    >
                        <div className="relative w-full aspect-square max-w-[500px]">
                            <div className="absolute inset-0 bg-primary/20 blur-[80px] rounded-full animate-pulse" />
                            <img
                                src="/images/resources/hub-hero.png"
                                alt="Digital Growth Hub"
                                className="relative z-10 w-full h-full object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-700"
                            />
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* FEATURED RESOURCES CARDS */}
            <section className="py-12 px-4 container mx-auto max-w-7xl -mt-10 relative z-20">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {featuredResources.map((resource, index) => (
                        <Link key={index} to={resource.link}>
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className={`group h-full bg-card border border-border rounded-3xl overflow-hidden shadow-2xl transition-all duration-300 ${resource.border} hover:-translate-y-2`}
                            >
                                {/* Image Container */}
                                <div className="relative h-64 bg-secondary/50 flex items-center justify-center p-6 overflow-hidden">
                                    <div className={`absolute inset-0 ${resource.bg} opacity-50 transition-opacity group-hover:opacity-100`} />
                                    <img
                                        src={resource.image}
                                        alt={resource.title}
                                        className="relative z-10 w-full h-full object-contain transition-transform duration-500 group-hover:scale-110 drop-shadow-xl"
                                    />
                                </div>

                                {/* Content */}
                                <div className="p-8">
                                    <div className="flex items-center gap-3 mb-4">
                                        <div className={`w-10 h-10 rounded-xl ${resource.bg} flex items-center justify-center ${resource.color}`}>
                                            <resource.icon size={20} />
                                        </div>
                                        <span className={`text-sm font-bold uppercase tracking-wider ${resource.color}`}>
                                            {resource.title}
                                        </span>
                                    </div>

                                    <h3 className="text-2xl font-bold mb-3 group-hover:text-foreground transition-colors">
                                        {resource.title}
                                    </h3>
                                    <p className="text-muted-foreground leading-relaxed mb-6">
                                        {resource.description}
                                    </p>

                                    <div className={`flex items-center gap-2 font-bold ${resource.color} group-hover:gap-3 transition-all`}>
                                        Access Now <ArrowRight size={18} />
                                    </div>
                                </div>
                            </motion.div>
                        </Link>
                    ))}
                </div>
            </section>

            {/* RECENT INSIGHTS (BLOGS) */}
            <section className="py-24 px-4 container mx-auto max-w-7xl">
                <div className="flex justify-between items-end mb-12">
                    <div>
                        <h2 className="text-3xl font-bold mb-2 flex items-center gap-3">
                            <Newspaper className="text-primary" /> Latest Insights
                        </h2>
                        <p className="text-muted-foreground">Strategic thinking from our team.</p>
                    </div>

                    <Link to="/resources/blogs" className="hidden md:flex items-center gap-2 px-4 py-2 border border-border rounded-full hover:bg-secondary transition-colors font-medium">
                        View All Articles <ArrowRight size={16} />
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {latestBlogs.map((blog, i) => (
                        <Link key={i} to={`/resources/blogs/${blog.id}`} className="group block">
                            <article className="bg-card border border-border rounded-2xl overflow-hidden hover:shadow-lg transition-all h-full flex flex-col hover:border-primary/30">
                                <div className="relative h-48 overflow-hidden">
                                    <img
                                        src={blog.mainImage}
                                        alt={blog.title}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                    />
                                    <div className="absolute top-4 left-4 bg-background/80 backdrop-blur text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                                        {blog.date}
                                    </div>
                                </div>

                                <div className="p-6 flex-grow flex flex-col">
                                    <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors line-clamp-2">
                                        {blog.title}
                                    </h3>
                                    <p className="text-muted-foreground text-sm leading-relaxed mb-4 line-clamp-3">
                                        {blog.description}
                                    </p>
                                    <div className="mt-auto flex items-center text-primary font-bold text-sm">
                                        Read Article
                                    </div>
                                </div>
                            </article>
                        </Link>
                    ))}
                </div>
            </section>

            {/* CTA / NEWSLETTER */}
            <section className="py-20 px-4">
                <NewsletterForm />
            </section>
        </div>
    );
}

function NewsletterForm() {
    const [email, setEmail] = React.useState('');
    const [status, setStatus] = React.useState('idle'); // idle, loading, success, error
    const [message, setMessage] = React.useState('');

    const handleSubscribe = async (e) => {
        e.preventDefault();

        // precise regex for email validation
        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

        if (!email) {
            setStatus('error');
            setMessage('Please enter your email address.');
            return;
        }

        if (!emailRegex.test(email)) {
            setStatus('error');
            setMessage('Please enter a valid email address.');
            return;
        }

        setStatus('loading');

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500));

        setStatus('success');
        setMessage("You're in! Check your inbox for your first brief.");
        setEmail('');
    };

    return (
        <div className="container mx-auto max-w-5xl bg-card dark:bg-gradient-to-br dark:from-gray-900 dark:to-black rounded-3xl p-12 md:p-20 relative overflow-hidden border border-border text-foreground dark:text-white shadow-2xl transition-colors duration-300">
            {/* Background Effects */}
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary/20 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-blue-500/10 rounded-full blur-[80px] pointer-events-none" />

            <div className="relative z-10 flex flex-col md:flex-row gap-12 items-center">
                <div className="md:w-1/2">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 border border-primary/40 text-primary-foreground text-sm font-bold uppercase tracking-wider mb-6">
                        <Zap size={14} /> Weekly Brief
                    </div>
                    <h2 className="text-3xl md:text-4xl font-black mb-4 leading-tight text-foreground dark:text-white">
                        Join the top 1% of <span className="text-primary">growth marketers</span>.
                    </h2>
                    <p className="text-muted-foreground text-lg leading-relaxed">
                        Get our latest frameworks, tools, and insights delivered straight to your inbox every Tuesday. No spam, just growth.
                    </p>
                </div>

                <div className="md:w-1/2 w-full">
                    {status === 'success' ? (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="bg-green-500/10 border border-green-500/20 rounded-2xl p-8 text-center"
                        >
                            <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4 text-white text-2xl">
                                ✓
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-2">Welcome Aboard!</h3>
                            <p className="text-gray-300">
                                {message}
                            </p>
                            <button
                                onClick={() => setStatus('idle')}
                                className="mt-6 text-sm font-bold text-green-400 hover:text-green-300 transition-colors"
                            >
                                Subscribe another email
                            </button>
                        </motion.div>
                    ) : (
                        <form className="flex flex-col gap-4" onSubmit={handleSubscribe}>
                            <div className="relative">
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => {
                                        setEmail(e.target.value);
                                        if (status === 'error') setStatus('idle');
                                    }}
                                    placeholder="Enter your work email"
                                    className={`w-full px-6 py-4 rounded-xl bg-white/10 border ${status === 'error' ? 'border-red-500 ring-1 ring-red-500' : 'border-white/10 focus:border-primary focus:ring-1 focus:ring-primary'} outline-none transition-all placeholder:text-gray-500`}
                                />
                                {status === 'error' && (
                                    <div className="absolute -bottom-6 left-0 text-red-500 text-xs font-bold flex items-center gap-1">
                                        ⚠ {message}
                                    </div>
                                )}
                            </div>

                            <button
                                disabled={status === 'loading'}
                                className="w-full bg-primary text-white font-bold px-8 py-4 rounded-xl hover:bg-primary/90 transition-all hover:scale-[1.02] shadow-lg shadow-primary/25 disabled:opacity-70 disabled:hover:scale-100 flex items-center justify-center gap-2"
                            >
                                {status === 'loading' ? (
                                    <>
                                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                        Subscribing...
                                    </>
                                ) : (
                                    'Subscribe for Free'
                                )}
                            </button>
                            <p className="text-xs text-gray-500 text-center mt-2">
                                Join 15,000+ subscribers. Unsubscribe anytime.
                            </p>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
}
