# Blog articles

One file per article in this folder, exporting a default object (any
existing article is a full example), and listed in `index.js`. Files here must not import anything except other files
in this folder: `scripts/prerender.mjs` loads them with plain Node at build
time to write each article's HTML, title and description for Google.

Fields:
- slug: the URL, /blog/<slug>. Lower-case words joined by hyphens.
- title: the page heading (H1).
- metaTitle: the Google result title, ideally under 60 characters.
- description: the Google result snippet, 140–160 characters.
- date: "YYYY-MM-DD" first published. updated (optional): last big edit.
- tag: short category, e.g. "Exam Technique".
- readMins: rough reading time.
- excerpt: one or two sentences for the blog list.
- body: array of blocks:
    { type: "p", text }            paragraph
    { type: "h2", text }           section heading (also builds the contents list)
    { type: "h3", text }           sub-heading
    { type: "ul", items: [..] }    bullet list
    { type: "ol", items: [..] }    numbered list
    { type: "tip", title, text }   highlighted examiner tip box
    { type: "example", title, text } worked example / model paragraph box
    { type: "signup" }             email sign-up box for the free essay guide
    { type: "course" }             Grade Transformation Course / Booster Packs box
- faqs: [{ q, a }] shown at the end and given to Google as FAQ data.
- related: slugs of other articles to link at the end.

Inside any text: **bold**, and [link text](/path) for links (internal paths
start with /).
