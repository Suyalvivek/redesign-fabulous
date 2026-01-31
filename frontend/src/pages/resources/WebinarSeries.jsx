import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
    Play,
    ArrowRight,
    CalendarDays,
    Users,
    Clock,
    MonitorPlay,
    Mic2,
    Lock,
    Zap
} from 'lucide-react';

export function WebinarSeries() {

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const upcomingWebinars = [
        {
            id: 1,
            title: "AI in Marketing 2026: The Agentic Web",
            date: "Oct 24, 2026",
            time: "2:00 PM EST",
            description: "Discover how autonomous AI agents are reshaping customer interactions and what it means for your SEO strategy.",
            tags: ["AI", "Strategy"],
            image: "/images/resources/webinars/webinar-cover.png"
        }
    ];

    const onDemandWebinars = [
        {
            id: "state-of-digital-marketing-2025",
            title: "State of Digital Marketing 2025",
            views: "12.5k",
            duration: "58 min",
            description: "Our annual breakdown of the biggest trends, threats, and opportunities facing CMOs this year.",
            tags: ["Trends", "Management"]
        },
        {
            id: "mastering-tiktok-ads-for-b2c-brands",
            title: "Mastering TikTok Ads for B2C Brands",
            views: "8.2k",
            duration: "45 min",
            description: "A deep dive into creative structures and bidding strategies that are crushing it on TikTok right now.",
            tags: ["Paid Social", "B2C"]
        },
        {
            id: "the-death-of-third-party-cookies",
            title: "Surviving the Correction: Post-Cookie Analytics",
            views: "15k",
            duration: "62 min",
            description: "Practical server-side tracking implementations to restore visibility in a privacy-first world.",
            tags: ["Analytics", "Privacy"]
        },
        {
            id: "ai-for-content-creation-masterclass",
            title: "AI Content Operations at Scale",
            views: "22k",
            duration: "50 min",
            description: "How to build a human-in-the-loop content factory that produces high-quality assets 10x faster.",
            tags: ["Content", "AI"]
        }
    ];

    return (
        <div className="min-h-screen bg-background text-foreground font-sans pt-20">

            {/* HERO SECTION */}
            <section className="relative py-20 px-4 overflow-hidden">
                <div className="absolute inset-0 bg-black -z-10" />
                <div className="absolute inset-0 bg-gradient-to-b from-primary/10 to-background -z-10 opacity-50" />

                {/* Animated Background Grid */}
                <div className="absolute inset-0 opacity-20 pointer-events-none"
                    style={{ backgroundImage: 'linear-gradient(rgba(255, 30, 30, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 30, 30, 0.1) 1px, transparent 1px)', backgroundSize: '40px 40px' }}
                />

                <div className="container mx-auto max-w-7xl relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="max-w-3xl mx-auto"
                    >
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 border border-primary/40 text-primary text-sm font-bold uppercase tracking-wider mb-6 backdrop-blur-sm">
                            <MonitorPlay size={14} /> Live & On-Demand
                        </div>
                        <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight text-white tracking-tight">
                            Future of <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-500">Marketing</span> Series
                        </h1>
                        <p className="text-xl text-gray-400 mb-10 leading-relaxed">
                            Join industry leaders as we explore the cutting edge of digital strategy.
                            No fluff, just actionable insights for forward-thinking brands.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* FEATURED / UPCOMING */}
            <section className="py-12 px-4 container mx-auto max-w-7xl -mt-10 relative z-20">
                <div className="bg-card/50 backdrop-blur-xl border border-primary/20 rounded-3xl p-1 shadow-2xl shadow-primary/10">
                    <div className="bg-background rounded-[20px] overflow-hidden flex flex-col md:flex-row">
                        {/* Image Side */}
                        <div className="md:w-1/2 relative min-h-[300px] overflow-hidden group">
                            <img
                                src={upcomingWebinars[0].image}
                                alt={upcomingWebinars[0].title}
                                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-8">
                                <div className="inline-flex items-center gap-2 text-primary font-bold mb-2 animate-pulse">
                                    <span className="w-2 h-2 rounded-full bg-primary" /> UPCOMING LIVE EVENT
                                </div>
                            </div>
                        </div>

                        {/* Content Side */}
                        <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
                            <div className="flex gap-4 text-sm font-medium text-muted-foreground mb-4">
                                <span className="flex items-center gap-2"><CalendarDays size={16} /> {upcomingWebinars[0].date}</span>
                                <span className="flex items-center gap-2"><Clock size={16} /> {upcomingWebinars[0].time}</span>
                            </div>

                            <h2 className="text-3xl font-bold mb-4">{upcomingWebinars[0].title}</h2>
                            <p className="text-muted-foreground mb-6 text-lg">
                                {upcomingWebinars[0].description}
                            </p>

                            {upcomingWebinars[0].speaker && (
                                <div className="flex items-center gap-4 mb-8">
                                    <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-primary">
                                        <Mic2 size={20} />
                                    </div>
                                    <div>
                                        <div className="font-bold">{upcomingWebinars[0].speaker}</div>
                                        <div className="text-xs text-muted-foreground uppercase tracking-wide">{upcomingWebinars[0].role}</div>
                                    </div>
                                </div>
                            )}

                            <button className="bg-primary text-white font-bold py-4 px-8 rounded-xl hover:bg-primary/90 transition-all flex items-center justify-center gap-3">
                                Reserve Your Seat <ArrowRight size={20} />
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* ON DEMAND GRID */}
            <section className="py-24 px-4 container mx-auto max-w-7xl">
                <div className="flex justify-between items-end mb-12">
                    <h2 className="text-3xl font-bold flex items-center gap-3">
                        <Play className="text-primary fill-primary" /> On-Demand Library
                    </h2>

                    <div className="hidden md:flex gap-2">
                        <button className="px-4 py-2 rounded-full border border-primary/50 bg-primary/10 text-primary font-medium">All</button>
                        <button className="px-4 py-2 rounded-full border border-border hover:border-primary/50 text-muted-foreground transition-colors">Strategy</button>
                        <button className="px-4 py-2 rounded-full border border-border hover:border-primary/50 text-muted-foreground transition-colors">Paid Ads</button>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {onDemandWebinars.map((webinar, index) => (
                        <Link to={`/resources/webinars/${webinar.id}`} key={index}>
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="group bg-card border border-border rounded-2xl overflow-hidden hover:border-primary/50 hover:shadow-xl transition-all duration-300 h-full flex flex-col"
                            >
                                {/* Thumbnail Area */}
                                <div className="relative aspect-video bg-muted overflow-hidden">
                                    {/* Placeholder Gradient Thumbnail since we don't have unique images for all yet */}
                                    <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-gray-800" />
                                    <div className="absolute inset-0 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                                        <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white border border-white/20 group-hover:bg-primary group-hover:border-primary transition-colors">
                                            <Play size={24} className="ml-1 fill-current" />
                                        </div>
                                    </div>

                                    <div className="absolute bottom-3 right-3 bg-black/80 text-white text-xs font-bold px-2 py-1 rounded">
                                        {webinar.duration}
                                    </div>
                                </div>

                                <div className="p-6 flex-grow flex flex-col">
                                    <div className="flex gap-2 mb-3">
                                        {webinar.tags.map(tag => (
                                            <span key={tag} className="text-xs font-bold uppercase tracking-wider text-primary bg-primary/5 px-2 py-1 rounded">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>

                                    <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors line-clamp-2">
                                        {webinar.title}
                                    </h3>
                                    <p className="text-muted-foreground text-sm leading-relaxed mb-4 line-clamp-3 flex-grow">
                                        {webinar.description}
                                    </p>

                                    <div className="flex items-center gap-2 text-xs text-muted-foreground mt-auto">
                                        <Users size={14} /> {webinar.views} viewers
                                    </div>
                                </div>
                            </motion.div>
                        </Link>
                    ))}
                </div>
            </section>

            {/* NEWSLETTER */}
            <section className="py-24 px-4 container mx-auto text-center">
                <div className="max-w-3xl mx-auto bg-secondary/30 border border-border rounded-3xl p-12 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-[80px]" />
                    <div className="relative z-10">
                        <Zap className="w-12 h-12 text-primary mx-auto mb-6" />
                        <h2 className="text-3xl font-bold mb-4">Never Miss an Update</h2>
                        <p className="text-muted-foreground mb-8 text-lg">
                            Get notified when we release new tools, playbooks, and upcoming webinar dates.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="flex-grow px-6 py-4 rounded-xl bg-background border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                            />
                            <button className="bg-primary text-white font-bold px-8 py-4 rounded-xl hover:bg-primary/90 whitespace-nowrap">
                                Subscribe
                            </button>
                        </div>
                    </div>
                </div>
            </section>

        </div>
    );
}
