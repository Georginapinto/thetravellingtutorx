// Runs after `craco build`. The site is a single-page app, so every page is
// served the same empty index.html until JavaScript runs. This writes a copy
// per page with its own title, description, canonical link and share tags,
// adds structured data to the homepage, and generates sitemap.xml and robots.txt — so Google and link previews see real
// content straight away.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const build = join(root, "build");
const load = (p) => import(pathToFileURL(join(root, p)).href);

const { SITE_URL, SITE_NAME, DEFAULT_IMAGE, PAGE_SEO } = await load("src/content/seo.js");

const template = readFileSync(join(build, "index.html"), "utf8");

const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const url = (path) => SITE_URL + path;
const jsonLd = (data) => `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>`;

const ORG = {
  "@type": "EducationalOrganization",
  "@id": `${SITE_URL}/#org`,
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  logo: url("/icon-512.png"),
  description: PAGE_SEO["/"].description,
  sameAs: ["https://www.tiktok.com/@thetravellingtutorx", "https://www.facebook.com/thetravellingtutorx/"],
};
const AUTHOR = {
  "@type": "Person",
  "@id": `${SITE_URL}/#georgina`,
  name: "Georgina",
  jobTitle: "AQA Sociology Examiner and Director of Sixth Form",
  url: url("/about"),
  image: url("/images/georgina.jpg"),
  worksFor: { "@id": `${SITE_URL}/#org` },
};

function page({ path, title, description, image = DEFAULT_IMAGE, type = "website", ld = [] }) {
  const head = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    `<link rel="canonical" href="${esc(url(path))}" />`,
    `<meta property="og:site_name" content="${esc(SITE_NAME)}" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:url" content="${esc(url(path))}" />`,
    `<meta property="og:type" content="${type}" />`,
    `<meta property="og:image" content="${esc(url(image))}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    ...ld.map(jsonLd),
  ].join("\n        ");

  const html = template
    // Drop the template's generic tags; the page's own go in their place.
    .replace(/<title>[\s\S]*?<\/title>/, "")
    .replace(/<meta name="description"[^>]*>/, "")
    .replace(/<meta (property="og:|name="twitter:)[^>]*>/g, "")
    // Our own tags from an earlier run, so running this twice is harmless.
    .replace(/<link rel="canonical"[^>]*>/g, "")
    .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g, "")
    .replace(/\n\s*\n(\s*<\/head>)/, "\n$1")
    .replace("</head>", `        ${head}\n    </head>`);

  const file = path === "/" ? join(build, "index.html") : join(build, path.slice(1), "index.html");
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
}

// ---- other pages ----
for (const [path, meta] of Object.entries(PAGE_SEO)) {
  const ld = path === "/"
    ? [{ "@context": "https://schema.org", "@graph": [ORG, AUTHOR, { "@type": "WebSite", name: SITE_NAME, url: `${SITE_URL}/` }] }]
    : [];
  page({ path, title: meta.title, description: meta.description, ld });
}

// ---- sitemap & robots ----
const today = new Date().toISOString().slice(0, 10);
const entries = [
  ...Object.keys(PAGE_SEO).map((p) => ({ loc: url(p), lastmod: today })),
];
writeFileSync(
  join(build, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.map((e) => `  <url><loc>${esc(e.loc)}</loc><lastmod>${e.lastmod}</lastmod></url>`).join("\n")}
</urlset>
`,
);
writeFileSync(join(build, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);

console.log(`Prerendered ${Object.keys(PAGE_SEO).length} pages; wrote sitemap.xml and robots.txt.`);
