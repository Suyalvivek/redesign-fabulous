import React, { useEffect } from "react";
import { Link } from "react-router-dom";

export function StateOfDigitalMarketing2025() {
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
          State of Digital Marketing 2025 Report
        </h1>

        <p className="text-lg text-muted-foreground mb-8">
          Our annual research report analyzing data from over 500+ global
          campaigns and emerging AI trends. This report highlights performance
          benchmarks, channel efficacy, creative trends, and practical
          recommendations to prepare teams for 2025.
        </p>

        <div className="bg-card rounded-2xl p-8 border border-border shadow-sm mb-8">
          <h2 className="text-2xl font-bold mb-4">What's inside</h2>
          <ul className="list-disc list-inside text-muted-foreground space-y-2">
            <li>
              Cross-channel performance benchmarks across paid, organic, and
              owned media.
            </li>
            <li>How AI is reshaping creative workflows and media buying.</li>
            <li>Case studies from 20+ high-performing campaigns.</li>
            <li>Practical playbook for teams to adopt in Q1 2025.</li>
          </ul>
        </div>

        <div className="flex items-center gap-4">
          <a
            href="#"
            className="inline-block bg-primary text-white px-6 py-3 rounded-full font-bold"
          >
            Download Report
          </a>
          <a
            href="#"
            className="inline-block text-muted-foreground hover:text-foreground"
          >
            Request a walkthrough
          </a>
        </div>
      </div>
    </div>
  );
}

export default StateOfDigitalMarketing2025;
