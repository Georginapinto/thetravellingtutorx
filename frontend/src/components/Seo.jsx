import { useEffect } from "react";
import { DEFAULT_IMAGE, SITE_URL } from "@/content/seo";

const setMeta = (attr, key, content) => {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
};

const setCanonical = (href) => {
  let el = document.head.querySelector('link[rel="canonical"]');
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", "canonical");
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
};

// Keeps the tab title, description, canonical link and share tags right as
// visitors move between pages. The same values are written into each page's
// HTML at build time (scripts/prerender.mjs) for Google and link previews.
export default function Seo({ title, description, path, image = DEFAULT_IMAGE, type = "website" }) {
  useEffect(() => {
    const url = SITE_URL + (path === "/" ? "/" : path);
    document.title = title;
    setMeta("name", "description", description);
    setMeta("property", "og:title", title);
    setMeta("property", "og:description", description);
    setMeta("property", "og:url", url);
    setMeta("property", "og:type", type);
    setMeta("property", "og:image", SITE_URL + image);
    setMeta("name", "twitter:card", "summary_large_image");
    setCanonical(url);
  }, [title, description, path, image, type]);
  return null;
}
