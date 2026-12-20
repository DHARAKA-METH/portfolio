"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { FaLinkedin } from "react-icons/fa6";
import { SiMedium } from "react-icons/si";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PortfolioLoader } from "@/components/ui/portfolio-loader";
import { JsonLd } from "@/components/seo/json-ld";
import { blogs } from "@/data/blogs";
import { site } from "@/data/site";

const displayFont =
  "[font-family:var(--font-geist-sans)]";

const monoFont = "[font-family:var(--font-geist-mono)]";

export default function BlogsPage() {
  const prefersReducedMotion = useReducedMotion();
  const [showLoader, setShowLoader] = useState(true);
  const [contentReady, setContentReady] = useState(false);
  const pageRef = useRef<HTMLElement>(null);
  const newestFirst = [...blogs].sort(
    (first, second) =>
      new Date(second.publishedAt).getTime() - new Date(first.publishedAt).getTime(),
  );

  useEffect(() => {
    const timer = window.setTimeout(
      () => setShowLoader(false),
      prefersReducedMotion ? 0 : 300,
    );
    return () => window.clearTimeout(timer);
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!contentReady || prefersReducedMotion) return;

    gsap.registerPlugin(ScrollTrigger);
    const context = gsap.context(() => {
      gsap.fromTo(
        "[data-blog-heading]",
        { autoAlpha: 0, y: 16 },
        { autoAlpha: 1, y: 0, duration: 0.6, ease: "power3.out" },
      );

      gsap.utils.toArray<HTMLElement>("[data-blog-reveal]").forEach((article) => {
        gsap.fromTo(
          article,
          { autoAlpha: 0, y: 24 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.65,
            ease: "power3.out",
            scrollTrigger: { trigger: article, start: "top 86%", once: true },
          },
        );
      });
    }, pageRef);

    return () => context.revert();
  }, [contentReady, prefersReducedMotion]);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Blog",
          "@id": `${site.url}/blogs#blog`,
          url: `${site.url}/blogs`,
          name: "Dharaka Meth's technical writing",
          description:
            "Technical articles by Dharaka Meth about software engineering, backend development, and developer tools.",
          author: { "@id": site.personId },
          blogPost: blogs.map((blog) => ({
            "@type": "BlogPosting",
            headline: blog.title,
            description: blog.excerpt,
            datePublished: blog.publishedAt,
            url: blog.url,
            image: blog.image,
            author: { "@id": site.personId },
          })),
        }}
      />
      <AnimatePresence onExitComplete={() => setContentReady(true)}>
        {showLoader && <PortfolioLoader />}
      </AnimatePresence>
      {contentReady && (
        <main ref={pageRef} className="mx-auto w-full max-w-[840px] px-5 pt-28 pb-24 sm:px-6">
          <section className="pt-8 pb-8">
            <h1 data-blog-heading className="font-editorial text-[44px] leading-[1.05] font-normal text-white sm:text-[56px]">
              My Blogs
            </h1>
            <p className="mt-3 max-w-[58ch] text-[15px] leading-relaxed text-white/60 sm:text-[16px]">
              Sharing what I learn through the blogs I write, with insights, experiences, and lessons from the topics I explore along the way.
            </p>
          </section>
          <section className="space-y-4 border-t border-white/10 pt-8">
            {newestFirst.map((blog) => (
              <article data-blog-reveal className="refined-card group grid gap-5 p-5 sm:grid-cols-[220px_minmax(0,1fr)] sm:items-start sm:gap-6 sm:p-6" key={blog.title}>
                <div className={`relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-gradient-to-br ${blog.accent} p-4 text-white`}>
                  {blog.image && <Image className="object-cover transition-transform duration-500 group-hover:scale-[1.04]" src={blog.image} alt={`${blog.title} cover`} fill sizes="(min-width: 640px) 220px, 100vw" />}
                  <div className="absolute inset-0 bg-black/40" aria-hidden="true" />
                  <span className={`${monoFont} relative text-[11px] tracking-[0.12em] text-white/80 uppercase`}>{blog.platform} article</span>
                  <span className={`${monoFont} absolute right-4 bottom-3 text-[12px] text-white/80`}>{blog.date}</span>
                </div>
                <div className="min-w-0">
                  <h2 className="font-editorial text-[24px] leading-[1.2] font-normal text-white transition-colors group-hover:text-[#cae8bd]">{blog.title}</h2>
                  <p className="mt-2.5 max-w-[65ch] text-[14px] leading-relaxed text-white/65 sm:text-[15px]">{blog.excerpt}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {blog.tags.map((tag) => <span className={`${monoFont} rounded-md border border-white/10 bg-[#1c1c1c] px-2.5 py-1 text-[12px] text-white/75`} key={tag}>{tag}</span>)}
                  </div>
                  <a className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-medium text-[#cae8bd] transition-opacity hover:opacity-80" href={blog.url} target="_blank" rel="noreferrer">
                    {blog.platform === "Medium" ? <SiMedium className="size-3.5" /> : <FaLinkedin className="size-3.5" />}
                    Read on {blog.platform}
                    <ArrowUpRight className="size-3.5 stroke-[1.75]" />
                  </a>
                </div>
              </article>
            ))}
          </section>
        </main>
      )}
    </>
  );
}
