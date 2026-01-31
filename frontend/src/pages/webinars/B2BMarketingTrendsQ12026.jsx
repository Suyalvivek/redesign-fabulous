import React, { useEffect } from "react";
import { Link } from "react-router-dom";

export function B2BMarketingTrendsQ12026() {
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
          B2B Marketing Trends Q1 2026
        </h1>

        <p className="text-lg text-muted-foreground mb-8">
          A strategic panel discussion with CMOs from billion-dollar tech
          companies on the future of B2B. Topics include account-based
          experiences, intent data, and sales-marketing alignment.
        </p>

        <div className="bg-card rounded-2xl p-8 border border-border shadow-sm mb-8">
          <h2 className="text-2xl font-bold mb-4">Panel highlights</h2>
          <ul className="list-disc list-inside text-muted-foreground space-y-2">
            <li>Reimagining ABM for high-velocity pipelines.</li>
            <li>Combining intent and engagement signals for prioritization.</li>
            <li>Creative approaches to drive buyer enablement at scale.</li>
          </ul>
        </div>

        <a
          href="#"
          className="inline-block bg-primary text-white px-6 py-3 rounded-full font-bold"
        >
          Watch Panel
        </a>
      </div>
    </div>
  );
}

export default B2BMarketingTrendsQ12026;
