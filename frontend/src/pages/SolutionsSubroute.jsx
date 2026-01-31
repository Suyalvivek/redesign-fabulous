import React, { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { NAV_LINKS } from "../data/navigation";
import { slugify } from "../utils/slugify";
import { SolutionDetail } from "./SolutionDetail";

export function SolutionsSubroute() {
  const { id } = useParams();

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  // For solutions, we check if it's a direct detail page
  // Solutions don't have main categories like Services/Industries do
  // but we provide a wrapper for consistency and future expansion

  // Fall back to solution detail
  return <SolutionDetail />;
}

export default SolutionsSubroute;
