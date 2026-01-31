import React from 'react';

export function Careers() {
    return (
        <div className="pt-32 pb-20 px-4 min-h-screen container mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-8">Careers</h1>
            <p className="text-xl text-muted-foreground mb-8">
                Join our team and help us build the future of digital growth.
            </p>
            <div className="bg-muted/30 p-8 rounded-2xl border border-border text-center">
                <h3 className="text-2xl font-semibold mb-4">No open positions currently</h3>
                <p className="text-muted-foreground">Check back later or send us your resume at careers@fabulousmedia.com</p>
            </div>
        </div>
    );
}
