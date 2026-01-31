import React from 'react';

export function MediaFeatures() {
    return (
        <div className="pt-32 pb-20 px-4 min-h-screen container mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-8">Media & Features</h1>
            <p className="text-xl text-muted-foreground mb-12">
                Fabulous Media in the news and press.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[1, 2, 3, 4, 5, 6].map((item) => (
                    <div key={item} className="border border-border rounded-xl overflow-hidden hover:shadow-lg transition-all group">
                        <div className="h-48 bg-muted flex items-center justify-center group-hover:bg-muted/80 transition-colors">
                            Article Image {item}
                        </div>
                        <div className="p-6">
                            <div className="text-xs font-bold text-red-500 mb-2 uppercase tracking-wide">Press Release</div>
                            <h3 className="text-xl font-bold mb-3 group-hover:text-red-500 transition-colors">Featured in Major Publication</h3>
                            <p className="text-sm text-muted-foreground mb-4">
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt.
                            </p>
                            <span className="text-sm font-medium underline">Read Article</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
