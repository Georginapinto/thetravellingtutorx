import React from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft, ArrowRight, Calendar, CheckCircle2, Clock, FileDown, Lightbulb, MonitorPlay, PenLine, Star,
} from "lucide-react";
import Seo from "@/components/Seo";
import ArticleText from "@/components/ArticleText";
import SignupForm from "@/components/SignupForm";
import NewsletterSignup from "@/components/NewsletterSignup";
import NotFound from "@/pages/NotFound";
import { BRAND } from "@/constants/testIds";
import { COURSE } from "@/constants/site";
import { getArticle } from "@/content/blog";
import { headingId } from "@/content/blog/format";

// The newsletter API keeps at most 50 characters of `source`.
const source = (where, slug) => `${where}:${slug}`.slice(0, 50);

export const formatDate = (d) =>
  new Date(`${d}T12:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

// Email box for the free essay guide, placed inside the article.
const SignupBox = ({ slug }) => (
  <aside className="not-prose my-10 rounded-3xl bg-brand-maroonSoft p-6 md:p-8" data-testid="article-signup">
    <div className="flex items-center gap-3">
      <div className="w-11 h-11 rounded-2xl bg-brand-maroon text-white grid place-items-center shrink-0"><FileDown className="w-5 h-5" /></div>
      <p className="font-semibold text-brand-ink text-lg leading-tight">Free: the A* essay structure examiners reward</p>
    </div>
    <p className="text-brand-ink/80 mt-3 mb-5 text-[15px]">
      My step-by-step essay structure with a full model answer, annotated by an AQA examiner. Instant download.
    </p>
    <SignupForm source={source("blog", slug)} cta="Send My Free Guide" testIds={false} />
  </aside>
);

// The paid next step: course and booster packs.
const CourseBox = () => (
  <aside className="not-prose my-10 rounded-3xl bg-brand-navyDeep text-white p-6 md:p-8" data-testid="article-course">
    <p className="font-handwritten text-lg text-white/80">ready for the full method?</p>
    <div className="grid sm:grid-cols-2 gap-5 mt-3">
      <div>
        <p className="flex items-center gap-2 font-semibold text-lg"><MonitorPlay className="w-5 h-5" /> {COURSE.title}</p>
        <p className="text-white/80 text-sm mt-2">
          Videos of me explaining every exam question, how to answer it step by step, plus A* model answers and practice questions.
        </p>
        <Link to="/resources#grade-transformation-course" className="mt-4 inline-flex h-11 px-6 items-center rounded-full bg-white text-brand-maroon font-semibold text-sm hover:bg-brand-cream">
          Buy the course <ArrowRight className="w-4 h-4 ml-1" />
        </Link>
      </div>
      <div>
        <p className="flex items-center gap-2 font-semibold text-lg"><Star className="w-5 h-5" /> Grade Booster Packs</p>
        <p className="text-white/80 text-sm mt-2">
          A* model answers with examiner insights and essay plans — the shortcut for revising a topic properly.
        </p>
        <Link to="/resources#grade-booster-packs" className="mt-4 inline-flex h-11 px-6 items-center rounded-full bg-brand-maroon hover:bg-brand-maroonDeep text-white font-semibold text-sm">
          Shop booster packs <ArrowRight className="w-4 h-4 ml-1" />
        </Link>
      </div>
    </div>
  </aside>
);

function Block({ b, slug }) {
  switch (b.type) {
    case "h2":
      return <h2 id={headingId(b.text)} className="scroll-mt-28 text-2xl md:text-3xl font-semibold text-brand-ink mt-12 mb-4 leading-tight"><ArticleText text={b.text} /></h2>;
    case "h3":
      return <h3 className="text-xl font-semibold text-brand-ink mt-8 mb-3"><ArticleText text={b.text} /></h3>;
    case "ul":
    case "ol": {
      const Tag = b.type;
      return (
        <Tag className={`my-5 space-y-2 pl-6 ${b.type === "ul" ? "list-disc" : "list-decimal"} marker:text-brand-maroon`}>
          {b.items.map((it, i) => <li key={i} className="pl-1"><ArticleText text={it} /></li>)}
        </Tag>
      );
    }
    case "tip":
      return (
        <div className="my-8 rounded-2xl border-l-4 border-brand-maroon bg-brand-cream p-5">
          <p className="flex items-center gap-2 font-semibold text-brand-maroon"><Lightbulb className="w-5 h-5" /> {b.title || "Examiner tip"}</p>
          <p className="mt-2"><ArticleText text={b.text} /></p>
        </div>
      );
    case "example":
      return (
        <div className="my-8 rounded-2xl bg-brand-navySoft border border-brand-navy/30 p-5">
          <p className="flex items-center gap-2 font-semibold text-brand-navyDeep"><PenLine className="w-5 h-5" /> {b.title || "Example"}</p>
          <div className="mt-2 space-y-3">
            {b.text.split("\n\n").map((para, i) => <p key={i}><ArticleText text={para} /></p>)}
          </div>
        </div>
      );
    case "signup":
      return <SignupBox slug={slug} />;
    case "course":
      return <CourseBox />;
    default:
      return <p className="my-5"><ArticleText text={b.text} /></p>;
  }
}

export default function BlogPost() {
  const { slug } = useParams();
  const a = getArticle(slug);
  if (!a) return <NotFound />;

  const contents = a.body.filter((b) => b.type === "h2");
  const related = (a.related || []).map(getArticle).filter(Boolean);

  return (
    <>
      <Seo title={a.metaTitle} description={a.description} path={`/blog/${a.slug}`} type="article" />

      <article className="pt-10 md:pt-16">
        <header className="container-px max-w-6xl mx-auto">
          <div className="max-w-3xl mx-auto lg:mx-0">
          <Link to="/blog" className="inline-flex items-center gap-1 text-sm text-brand-mute hover:text-brand-maroon">
            <ArrowLeft className="w-4 h-4" /> All revision guides
          </Link>
          <span className="block mt-6 w-fit text-xs px-3 py-1 rounded-full bg-brand-maroonSoft text-brand-maroon font-semibold">{a.tag}</span>
          <h1 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-brand-ink leading-tight">{a.title}</h1>
          <div className="mt-6 flex items-center gap-3">
            <img src={BRAND.photo} alt="" className="w-11 h-11 rounded-full object-cover object-top" />
            <div className="text-sm">
              <p className="font-semibold text-brand-ink">Georgina · AQA Sociology examiner</p>
              <p className="text-brand-mute flex flex-wrap gap-x-3">
                <span className="inline-flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {formatDate(a.updated || a.date)}</span>
                <span className="inline-flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {a.readMins} min read</span>
              </p>
            </div>
          </div>
          </div>
        </header>

        <div className="container-px max-w-6xl mx-auto mt-10 grid lg:grid-cols-[minmax(0,1fr)_300px] gap-12">
          <div className="max-w-3xl w-full mx-auto lg:mx-0 text-[17px] leading-relaxed text-brand-ink/90">
            {contents.length > 2 && (
              <nav aria-label="Contents" className="rounded-2xl border border-border/70 bg-white p-5 mb-8">
                <p className="font-semibold text-brand-ink mb-2">In this guide</p>
                <ol className="space-y-1.5 text-[15px] list-decimal pl-5 marker:text-brand-maroon">
                  {contents.map((h) => (
                    <li key={h.text}><a href={`#${headingId(h.text)}`} className="text-brand-ink/80 hover:text-brand-maroon">{h.text.replace(/\*\*/g, "")}</a></li>
                  ))}
                </ol>
              </nav>
            )}

            {a.body.map((b, i) => <Block key={i} b={b} slug={a.slug} />)}

            {a.faqs?.length > 0 && (
              <section className="mt-14">
                <h2 id="faqs" className="text-2xl md:text-3xl font-semibold text-brand-ink mb-5">Frequently asked questions</h2>
                <div className="space-y-3">
                  {a.faqs.map((f) => (
                    <details key={f.q} className="group rounded-2xl bg-brand-cream border border-border/60 p-5">
                      <summary className="cursor-pointer font-semibold text-brand-ink list-none flex justify-between gap-3">
                        {f.q}<span className="text-brand-maroon group-open:rotate-45 transition-transform">+</span>
                      </summary>
                      <p className="mt-3 text-[16px]"><ArticleText text={f.a} /></p>
                    </details>
                  ))}
                </div>
              </section>
            )}

            <div className="mt-12 rounded-3xl bg-white border border-border/60 p-6 flex gap-4 items-start">
              <img src={BRAND.photo} alt="Georgina, AQA Sociology examiner" className="w-16 h-16 rounded-2xl object-cover object-top shrink-0" />
              <div className="text-[15px]">
                <p className="font-semibold text-brand-ink">About the author</p>
                <p className="text-brand-mute mt-1">
                  Georgina has been an AQA Sociology examiner for 9 years and is a Director of Sixth Form and former Head of
                  Sociology. She has taught thousands of students and shares examiner insight through tuition, revision
                  resources and her popular TikTok lessons. <Link to="/about" className="text-brand-maroon font-medium">More about Georgina</Link>
                </p>
              </div>
            </div>
          </div>

          <aside className="hidden lg:block">
            <div className="sticky top-28 space-y-5">
              <div className="rounded-3xl bg-brand-maroonSoft p-6">
                <p className="font-semibold text-brand-ink text-lg leading-tight">Get the free A* essay structure</p>
                <p className="text-sm text-brand-ink/75 mt-2 mb-4">Annotated by an AQA examiner. Instant download.</p>
                <SignupForm source={source("blog-side", a.slug)} cta="Send It Free" testIds={false} stacked />
              </div>
              <div className="rounded-3xl bg-brand-navyDeep text-white p-6">
                <p className="font-semibold text-lg leading-tight">{COURSE.title}</p>
                <ul className="mt-3 space-y-1.5 text-sm text-white/85">
                  {["Every exam question explained on video", "Step-by-step answer method", "A* model answers + practice questions"].map((t) => (
                    <li key={t} className="flex gap-2"><CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" /> {t}</li>
                  ))}
                </ul>
                <Link to="/resources#grade-transformation-course" className="mt-5 flex h-11 items-center justify-center rounded-full bg-white text-brand-maroon font-semibold text-sm hover:bg-brand-cream">
                  Buy now
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </article>

      {related.length > 0 && (
        <section className="container-px max-w-6xl mx-auto mt-16">
          <h2 className="text-2xl font-semibold text-brand-ink mb-5">Keep reading</h2>
          <div className="grid md:grid-cols-3 gap-5">
            {related.map((r) => (
              <Link key={r.slug} to={`/blog/${r.slug}`} className="rounded-3xl p-6 bg-brand-cream border border-border/60 hover:-translate-y-1 hover:shadow-hover transition-all">
                <span className="text-xs px-3 py-1 rounded-full bg-brand-maroonSoft text-brand-maroon font-semibold">{r.tag}</span>
                <p className="mt-3 font-semibold text-brand-ink leading-snug">{r.title}</p>
                <p className="text-sm text-brand-maroon mt-3 inline-flex items-center gap-1">Read guide <ArrowRight className="w-4 h-4" /></p>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="section-y">
        <div className="container-px max-w-7xl mx-auto">
          <NewsletterSignup source={source("blog-end", a.slug)} />
        </div>
      </section>
    </>
  );
}
