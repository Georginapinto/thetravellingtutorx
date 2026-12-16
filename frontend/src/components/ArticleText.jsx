import React from "react";
import { Link } from "react-router-dom";
import { parseInline } from "@/content/blog/format";

// Renders article text with **bold** and [links](/path).
export default function ArticleText({ text }) {
  return parseInline(text).map((p, i) => {
    if (p.t === "b") return <strong key={i} className="font-semibold text-brand-ink">{p.v}</strong>;
    if (p.t === "a") {
      const cls = "text-brand-maroon font-medium underline underline-offset-2 hover:text-brand-maroonDeep";
      return p.href.startsWith("/")
        ? <Link key={i} to={p.href} className={cls}>{p.v}</Link>
        : <a key={i} href={p.href} target="_blank" rel="noreferrer" className={cls}>{p.v}</a>;
    }
    return <React.Fragment key={i}>{p.v}</React.Fragment>;
  });
}
