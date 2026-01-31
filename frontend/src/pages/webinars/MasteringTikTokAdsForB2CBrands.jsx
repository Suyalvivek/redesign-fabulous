import React, { useEffect } from "react";
import { Link } from "react-router-dom";

export function MasteringTikTokAdsForB2CBrands() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-32 pb-20 px-4 min-h-screen container mx-auto">
      <Link
        to="/resources/webinars"
        className="text-primary hover:underline mb-8 block font-medium"
      >
        &larr; Back to Webinars
      </Link>

      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          Mastering TikTok Ads for B2C Brands
        </h1>

        <p className="text-lg text-muted-foreground mb-8">
          Watch our recorded session on creating viral ad creative that
          resonates with the TikTok algorithm. Learn formats, hooks, testing
          cadence, and budget strategies used by top-performing B2C advertisers.
        </p>

        <div className="bg-card rounded-2xl p-8 border border-border shadow-sm mb-8">
          <h2 className="text-2xl font-bold mb-4">Key takeaways</h2>
          <ul className="list-disc list-inside text-muted-foreground space-y-2">
            <li>Creative templates that win on For You Page (FYP).</li>
            <li>Micro-testing frameworks for rapid creative iteration.</li>
            <li>Audience segmentation tactics for better ROI.</li>
            <li>Reporting metrics beyond ROAS to measure brand lift.</li>
          </ul>
        </div>

        <div className="mb-8">
          <div className="bg-black/60 rounded-lg overflow-hidden aspect-video flex items-center justify-center text-white">
            Video placeholder
          </div>
        </div>

        <a
          href="#"
          className="inline-block bg-primary text-white px-6 py-3 rounded-full font-bold"
        >
          Watch Recording
        </a>
      </div>
    </div>
  );
}

export default MasteringTikTokAdsForB2CBrands;
