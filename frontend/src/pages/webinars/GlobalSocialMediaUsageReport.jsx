import React, { useEffect } from "react";
import { Link } from "react-router-dom";

export function GlobalSocialMediaUsageReport() {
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
          Global Social Media Usage Report
        </h1>

        <p className="text-lg text-muted-foreground mb-8">
          Detailed statistics on platform growth, user demographics, and
          shifting consumption behaviors. This report gives marketers the data
          they need to prioritize platforms and formats for 2025–26.
        </p>

        <div className="bg-card rounded-2xl p-8 border border-border shadow-sm mb-8">
          <h2 className="text-2xl font-bold mb-4">Included metrics</h2>
          <ul className="list-disc list-inside text-muted-foreground space-y-2">
            <li>Platform growth rates by region and age cohort.</li>
            <li>Content-type consumption and engagement benchmarks.</li>
            <li>Advertising CPM trends and category-wise performance.</li>
          </ul>
        </div>

        <a
          href="#"
          className="inline-block bg-primary text-white px-6 py-3 rounded-full font-bold"
        >
          Download Report
        </a>
      </div>
    </div>
  );
}

export default GlobalSocialMediaUsageReport;
