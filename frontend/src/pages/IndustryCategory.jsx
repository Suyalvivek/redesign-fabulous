import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { NAV_LINKS } from '../data/navigation';
import { INDUSTRY_CATEGORIES } from '../data/industry_details';
import { slugify } from '../utils/slugify';
import {
    GraduationCap, Car, HeartPulse, Gem, Sparkles, Building2, Users, ArrowRight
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

export function IndustryCategory() {
    const { category } = useParams();

    // Find the matching category key from NAV_LINKS.INDUSTRIES.categories
    const categoryKey = Object.keys(NAV_LINKS.INDUSTRIES.categories).find(
        key => slugify(key) === category
    );

    if (!categoryKey) {
        return (
            <div className="pt-32 pb-20 px-4 min-h-screen container mx-auto text-center">
                <h1 className="text-4xl font-bold mb-4">Category Not Found</h1>
                <Link to="/industries" className="text-primary hover:underline">Return to Industries</Link>
            </div>
        );
    }

    const items = NAV_LINKS.INDUSTRIES.categories[categoryKey];
    const categoryTitle = categoryKey.replace('_', ' & ');

    // Get description from INDUSTRY_CATEGORIES if available
    const categoryData = INDUSTRY_CATEGORIES[categoryKey.toLowerCase().replace(/_/g, '-')] || {};
    const categoryDescription = categoryData.description || `Explore our work and solutions in the ${categoryTitle} sector.`;


    return (
        <div className="pt-32 pb-20 px-4 min-h-screen container mx-auto">
            <Link to="/industries" className="text-primary hover:underline mb-8 block">&larr; All Industries</Link>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 capitalize">{categoryTitle}</h1>
            <p className="text-xl text-muted-foreground mb-12 max-w-3xl">
                {categoryDescription}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {items.map((item) => (
                    <Link
                        key={item}
                        to={`/industries/${category}/${slugify(item)}`}
                        className="group bg-card border border-border rounded-2xl overflow-hidden hover:shadow-xl hover:border-primary/20 transition-all flex flex-col"
                    >
                        <div className="h-48 bg-primary/5 flex items-center justify-center group-hover:bg-primary/10 transition-colors border-b border-border/50 text-primary">
                            {(() => {
                                const Icon = INDUSTRY_ICONS[categoryKey] || Building2;
                                return <Icon size={48} strokeWidth={1.5} className="group-hover:scale-110 transition-transform duration-300" />;
                            })()}
                        </div>
                        <div className="p-6 flex flex-col flex-grow">
                            <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{item}</h3>
                            <p className="text-sm text-muted-foreground mb-4 flex-grow">
                                Explore our specialized {categoryTitle.toLowerCase()} solutions and success stories for {item}.
                            </p>
                            <div className="flex items-center gap-2 text-primary text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                                View Case Study <ArrowRight size={14} />
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}
