import React from "react";
import { useLocation } from "react-router-dom";
import Seo from "@/components/Seo";
import { PAGE_SEO } from "@/content/seo";

// Applies the title/description from content/seo.js for the current page.
// Blog articles set their own with <Seo>.
export default function RouteSeo() {
  const { pathname } = useLocation();
  const path = pathname.length > 1 ? pathname.replace(/\/$/, "") : "/";
  const meta = PAGE_SEO[path];
  if (!meta) return null;
  return <Seo title={meta.title} description={meta.description} path={path} />;
}
