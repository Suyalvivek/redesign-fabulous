import React from 'react';
import { Link } from 'react-router-dom';
import { NAV_LINKS } from '../data/navigation';
import { slugify } from '../utils/slugify';

export function About() {
    return (
        <div className="pt-32 pb-20 px-4 min-h-screen container mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-8">About Us</h1>
            <ul className="space-y-4">
                {NAV_LINKS.ABOUT.map(item => (
                    <li key={item}>
                        <Link
                            to={`/${slugify(item)}`}
                            className="text-xl hover:text-primary transition-colors cursor-pointer block"
                        >
                            {item}
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export function Resources() {
    return (
        <div className="pt-32 pb-20 px-4 min-h-screen container mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-8">Resources</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {NAV_LINKS.RESOURCES.map(item => (
                    <Link key={item.title} to={`/resources/${item.path}`} className="block">
                        <div className="p-6 border border-border rounded-xl hover:border-primary transition-colors cursor-pointer h-full">
                            <h3 className="font-bold text-lg">{item.title}</h3>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}


