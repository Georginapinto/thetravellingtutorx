// Runs after `craco build`. The site is a single-page app, so every page is
// served the same empty index.html until JavaScript runs. This writes a copy
// per page with its own title, description, canonical link and share tags,
// puts each blog article's full text in the HTML, adds structured data, and
// generates sitemap.xml and robots.txt — so Google and link previews see real
// content straight away. React replaces the article HTML when it loads.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const build = join(root, "build");
const load = (p) => import(pathToFileURL(join(root, p)).href);

const { SITE_URL, SITE_NAME, DEFAULT_IMAGE, PAGE_SEO } = await load("src/content/seo.js");
const { ARTICLES } = await load("src/content/blog/index.js");
const { parseInline, headingId } = await load("src/content/blog/format.js");

const template = readFileSync(join(build, "index.html"), "utf8");

const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const inline = (text) =>
  parseInline(text)
    .map((p) =>
      p.t === "b" ? `<strong>${esc(p.v)}</strong>` : p.t === "a" ? `<a href="${esc(p.href)}">${esc(p.v)}</a>` : esc(p.v),
    )
    .join("");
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

function page({ path, title, description, image = DEFAULT_IMAGE, type = "website", ld = [], body = "" }) {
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

  let html = template
    // Drop the template's generic tags; the page's own go in their place.
    .replace(/<title>[\s\S]*?<\/title>/, "")
    .replace(/<meta name="description"[^>]*>/, "")
    .replace(/<meta (property="og:|name="twitter:)[^>]*>/g, "")
    // Our own tags from an earlier run, so running this twice is harmless.
    .replace(/<link rel="canonical"[^>]*>/g, "")
    .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g, "")
    .replace(/\n\s*\n(\s*<\/head>)/, "\n$1")
    .replace("</head>", `        ${head}\n    </head>`);
  if (body) html = html.replace('<div id="root"></div>', `<div id="root">${body}</div>`);

  const file = path === "/" ? join(build, "index.html") : join(build, path.slice(1), "index.html");
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
}

// ---- articles ----
function articleHtml(a) {
  const blocks = a.body
    .map((b) => {
      switch (b.type) {
        case "h2": return `<h2 id="${headingId(b.text)}">${inline(b.text)}</h2>`;
        case "h3": return `<h3>${inline(b.text)}</h3>`;
        case "ul":
        case "ol": return `<${b.type}>${b.items.map((i) => `<li>${inline(i)}</li>`).join("")}</${b.type}>`;
        case "tip":
        case "example":
          return `<aside><p><strong>${esc(b.title || (b.type === "tip" ? "Examiner tip" : "Example"))}</strong></p>${b.text
            .split("\n\n").map((p) => `<p>${inline(p)}</p>`).join("")}</aside>`;
        case "signup":
          return `<p><a href="/free-resources">Get the free A* essay structure guide</a></p>`;
        case "course":
          return `<p><a href="/resources#grade-transformation-course">Grade Transformation Course</a> · <a href="/resources#grade-booster-packs">Grade Booster Packs</a></p>`;
        default: return `<p>${inline(b.text)}</p>`;
      }
    })
    .join("\n");
  const faqs = (a.faqs || [])
    .map((f) => `<h3>${esc(f.q)}</h3><p>${inline(f.a)}</p>`)
    .join("");
  return `<article class="container-px max-w-3xl mx-auto pt-16 pb-16 text-[17px] leading-relaxed">
<p><a href="/blog">AQA Sociology revision guides</a></p>
<h1 class="text-4xl font-semibold">${esc(a.title)}</h1>
<p>By Georgina, AQA Sociology examiner · ${esc(a.updated || a.date)}</p>
${blocks}
${faqs ? `<h2>Frequently asked questions</h2>${faqs}` : ""}
</article>`;
}

for (const a of ARTICLES) {
  const path = `/blog/${a.slug}`;
  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: a.title,
      description: a.description,
      datePublished: a.date,
      dateModified: a.updated || a.date,
      author: AUTHOR,
      publisher: ORG,
      image: url(DEFAULT_IMAGE),
      mainEntityOfPage: url(path),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: url("/") },
        { "@type": "ListItem", position: 2, name: "Revision guides", item: url("/blog") },
        { "@type": "ListItem", position: 3, name: a.title, item: url(path) },
      ],
    },
  ];
  if (a.faqs?.length) {
    ld.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: a.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: parseInline(f.a).map((p) => p.v).join("") },
      })),
    });
  }
  page({ path, title: a.metaTitle, description: a.description, type: "article", ld, body: articleHtml(a) });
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
  ...ARTICLES.map((a) => ({ loc: url(`/blog/${a.slug}`), lastmod: a.updated || a.date })),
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

console.log(`Prerendered ${ARTICLES.length} articles and ${Object.keys(PAGE_SEO).length} pages; wrote sitemap.xml and robots.txt.`);
