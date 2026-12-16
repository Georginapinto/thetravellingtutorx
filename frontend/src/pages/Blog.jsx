import React from "react";
import { Link } from "react-router-dom";
import PageHero from "@/components/PageHero";
import NewsletterSignup from "@/components/NewsletterSignup";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { ARTICLES } from "@/content/blog";
import { formatDate } from "@/pages/BlogPost";

export default function Blog() {
  const [lead, ...rest] = ARTICLES;
  return (
    <>
      <PageHero
        eyebrow="revision guides"
        title="AQA Sociology revision tips & exam technique."
        lede="Free, examiner-written guides to AQA A-Level Sociology: how to get an A*, answer 20 and 30-mark questions, evaluate theories and revise each paper."
      />

      <section className="pb-16 bg-white pt-14">
        <div className="container-px max-w-7xl mx-auto">
          <Link
            to={`/blog/${lead.slug}`}
            className="block rounded-[2rem] p-8 md:p-10 bg-brand-navyDeep text-white hover:shadow-hover transition-shadow"
          >
            <span className="text-xs px-3 py-1 rounded-full bg-white/15 font-semibold">{lead.tag}</span>
            <h2 className="mt-4 text-2xl md:text-4xl font-semibold leading-tight max-w-3xl">{lead.title}</h2>
            <p className="text-white/80 mt-3 max-w-2xl">{lead.excerpt}</p>
            <p className="mt-5 inline-flex items-center gap-1 font-semibold">Read the guide <ArrowRight className="w-4 h-4" /></p>
          </Link>

          <div className="mt-6 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {rest.map((p) => (
              <Link
                key={p.slug}
                to={`/blog/${p.slug}`}
                className="flex flex-col rounded-3xl p-7 bg-brand-cream border border-border/60 shadow-soft hover:-translate-y-1 hover:shadow-hover transition-all"
              >
                <span className="w-fit text-xs px-3 py-1 rounded-full bg-brand-maroonSoft text-brand-maroon font-semibold">{p.tag}</span>
                <h2 className="mt-3 text-xl font-semibold text-brand-ink leading-snug">{p.title}</h2>
                <p className="text-brand-mute text-sm mt-2 flex-1">{p.excerpt}</p>
                <p className="text-xs text-brand-mute mt-5 flex gap-3">
                  <span className="inline-flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {formatDate(p.date)}</span>
                  <span className="inline-flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {p.readMins} min</span>
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-brand-maroon text-sm font-semibold">Read guide <ArrowRight className="w-4 h-4" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="container-px max-w-7xl mx-auto">
          <NewsletterSignup source="blog-index" />
        </div>
      </section>
    </>
  );
}
