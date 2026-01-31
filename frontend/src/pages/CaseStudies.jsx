import React from 'react';
import { Link } from 'react-router-dom';
import { INDUSTRY_DETAILS } from '../data/industry_details';
import { NAV_LINKS } from '../data/navigation';
import { slugify } from '../utils/slugify';

export function CaseStudies() {


    const renderContent = () => {
        return (
            <div className="space-y-16">
                {Object.entries(NAV_LINKS.INDUSTRIES.categories).map(([industry, stories]) => {
                    if (stories.length === 0) return null;
                    return (
                        <div key={industry} className="space-y-6">
                            <h3 className="text-2xl font-bold border-b border-border/50 pb-2">{industry.replace('_', ' & ')}</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                {stories.map(storyTitle => {
                                    const slug = slugify(storyTitle);
                                    const story = INDUSTRY_DETAILS[slug];
                                    if (!story) return null;

                                    return (
                                        <Link key={slug} to={`/industries/${slug}`} className="group block h-full">
                                            <div className="bg-card rounded-xl overflow-hidden border border-border h-full hover:shadow-lg transition-all duration-300 flex flex-col">
                                                <div className="h-48 overflow-hidden relative">
                                                    {story.heroImage ? (
                                                        <img
                                                            src={story.heroImage}
                                                            alt={story.title}
                                                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                                        />
                                                    ) : (
                                                        <div className="w-full h-full bg-muted flex items-center justify-center text-muted-foreground">
                                                            No Image
                                                        </div>
                                                    )}
                                                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                                        <span className="text-white font-bold border border-white/50 px-4 py-2 rounded-full backdrop-blur-sm">View Case Study</span>
                                                    </div>
                                                </div>
                                                <div className="p-6 flex flex-col flex-grow">
                                                    <h4 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{story.title}</h4>
                                                    <p className="text-sm text-muted-foreground mb-4 line-clamp-3 flex-grow">{story.overview}</p>
                                                    <div className="text-primary text-sm font-semibold flex items-center gap-2 mt-auto">
                                                        Read Success Story &rarr;
                                                    </div>
                                                </div>
                                            </div>
                                        </Link>
                                    );
                                })}
                            </div>
                        </div>
                    );
                })}
            </div>
        );
    };

    return (
        <div className="pt-32 pb-20 px-4 min-h-screen container mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-8">Case Studies</h1>

            <div className="space-y-12">
                {renderContent()}
            </div>
        </div>
    );
}
