import React, { useEffect } from "react";
import { Link } from "react-router-dom";

export function TheDeathOfThirdPartyCookies() {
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
          The Death of Third-Party Cookies
        </h1>

        <p className="text-lg text-muted-foreground mb-8">
          How to prepare your tracking and attribution systems for a
          privacy-first, cookieless world. This session covers first-party data
          strategies, server-side tracking, and privacy-safe measurement
          approaches.
        </p>

        <div className="bg-card rounded-2xl p-8 border border-border shadow-sm mb-8">
          <h2 className="text-2xl font-bold mb-4">Agenda</h2>
          <ol className="list-decimal list-inside text-muted-foreground space-y-2">
            <li>Overview of the deprecation timeline and platform impacts.</li>
            <li>Implementing privacy-first tracking and consent flows.</li>
            <li>Attribution models that work without third-party cookies.</li>
            <li>Customer data platforms and long-term data strategy.</li>
          </ol>
        </div>

        <div className="flex items-center gap-4">
          <a
            href="#"
            className="inline-block bg-primary text-white px-6 py-3 rounded-full font-bold"
          >
            Watch Webinar
          </a>
          <a href="#" className="inline-block text-muted-foreground">
            Download slides
          </a>
        </div>
      </div>
    </div>
  );
}

export default TheDeathOfThirdPartyCookies;
