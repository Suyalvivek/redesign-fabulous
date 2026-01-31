import React, { useEffect } from "react";
import { Link } from "react-router-dom";

export function AIForContentCreationMasterclass() {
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
          AI for Content Creation Masterclass
        </h1>

        <p className="text-lg text-muted-foreground mb-8">
          Live demo of using the latest AI tools to speed up your content
          workflow 10x while maintaining quality. We demonstrate prompt
          strategies, multi-format repurposing, and human-in-the-loop checks.
        </p>

        <div className="bg-card rounded-2xl p-8 border border-border shadow-sm mb-8">
          <h2 className="text-2xl font-bold mb-4">What you'll learn</h2>
          <ul className="list-disc list-inside text-muted-foreground space-y-2">
            <li>
              Prompting best practices for marketing copy and long-form
              articles.
            </li>
            <li>
              Automated repurposing: from article to short-form videos and
              posts.
            </li>
            <li>
              Quality controls and editorial workflows for AI-assisted content.
            </li>
          </ul>
        </div>

        <a
          href="#"
          className="inline-block bg-primary text-white px-6 py-3 rounded-full font-bold"
        >
          Watch Masterclass
        </a>
      </div>
    </div>
  );
}

export default AIForContentCreationMasterclass;
