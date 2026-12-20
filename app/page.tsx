"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Boxes,
  Check,
  Clock,
  Cloud,
  Copy,
  Database,
  Download,
  HardDrive,
  Image as ImageIcon,
  KeyRound,
  Mail,
  Plus,
  ShieldCheck,
  Terminal,
  Waypoints,
  Zap,
} from "lucide-react";
import { FaJava, FaLinkedin } from "react-icons/fa6";
import {
  SiDocker,
  SiExpress,
  SiFirebase,
  SiFlutter,
  SiGithub,
  SiInstagram,
  SiJavascript,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNginx,
  SiNodedotjs,
  SiReact,
  SiSpringboot,
  SiTailwindcss,
  SiTypescript,
  SiX,
} from "react-icons/si";
import { PortfolioLoader } from "@/components/ui/portfolio-loader";
import { JsonLd } from "@/components/seo/json-ld";
import { InternshipStatus } from "@/components/ui/InternshipStatus";
import { blogs } from "@/data/blogs";
import { selectedProjects } from "@/data/selected-projects";
import { skills } from "@/data/skills";
import { volunteerExperiences } from "@/data/volunteers";
import {
  realWorldContributions,
  type RealWorldContribution,
} from "@/data/real-world-contributions";
import { site } from "@/data/site";

const monoFont = "[font-family:var(--font-geist-mono)]";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#cae8bd] focus-visible:ring-offset-2 focus-visible:ring-offset-black";

const techChipIcons: Record<string, ReactNode> = {
  Java: <FaJava className="size-3.5 text-[#F89820]" aria-hidden="true" />,
  "Spring Boot": <SiSpringboot className="size-3.5 text-[#6DB33F]" aria-hidden="true" />,
  "Node.js": <SiNodedotjs className="size-3.5 text-[#5FA04E]" aria-hidden="true" />,
  "Express.js": <SiExpress className="size-3.5 text-white/80" aria-hidden="true" />,
  "REST APIs": <Waypoints className="size-3.5 text-[#0EA5E9]" aria-hidden="true" />,
  Microservices: <Boxes className="size-3.5 text-[#EA580C]" aria-hidden="true" />,
  JWT: <KeyRound className="size-3.5 text-[#CA8A04]" aria-hidden="true" />,
  MySQL: <SiMysql className="size-3.5 text-[#4479A1]" aria-hidden="true" />,
  MongoDB: <SiMongodb className="size-3.5 text-[#47A248]" aria-hidden="true" />,
  "Cloud Firestore": <Database className="size-3.5 text-[#F97316]" aria-hidden="true" />,
  AWS: <Cloud className="size-3.5 text-[#FF9900]" aria-hidden="true" />,
  Docker: <SiDocker className="size-3.5 text-[#2496ED]" aria-hidden="true" />,
  NGINX: <SiNginx className="size-3.5 text-[#009639]" aria-hidden="true" />,
  Firebase: <SiFirebase className="size-3.5 text-[#FFCA28]" aria-hidden="true" />,
  "GitHub Actions": <SiGithub className="size-3.5 text-white/80" aria-hidden="true" />,
  Linux: <Terminal className="size-3.5 text-[#FCC624]" aria-hidden="true" />,
  JavaScript: <SiJavascript className="size-3.5 text-[#F7DF1E]" aria-hidden="true" />,
  TypeScript: <SiTypescript className="size-3.5 text-[#3178C6]" aria-hidden="true" />,
  React: <SiReact className="size-3.5 text-[#61DAFB]" aria-hidden="true" />,
  "Next.js": <SiNextdotjs className="size-3.5 text-white/90" aria-hidden="true" />,
  "Tailwind CSS": <SiTailwindcss className="size-3.5 text-[#06B6D4]" aria-hidden="true" />,
  "React Native": <SiReact className="size-3.5 text-[#61DAFB]" aria-hidden="true" />,
  Flutter: <SiFlutter className="size-3.5 text-[#02569B]" aria-hidden="true" />,
  "AWS Lambda": <Zap className="size-3.5 text-[#FF9900]" aria-hidden="true" />,
  "Amazon S3": <HardDrive className="size-3.5 text-[#569A31]" aria-hidden="true" />,
  "Amazon DynamoDB": <Database className="size-3.5 text-[#4053D6]" aria-hidden="true" />,
  "Amazon Cognito": <ShieldCheck className="size-3.5 text-[#DD344C]" aria-hidden="true" />,
  "Amazon EventBridge": <Clock className="size-3.5 text-[#FF4F8B]" aria-hidden="true" />,
  "Amazon CloudWatch": <Activity className="size-3.5 text-[#FF4F8B]" aria-hidden="true" />,
};

const roleItems = [
  "Aspiring Engineer",
  "Learning & Building Full-Stack Web Applications",
  "Linux & Cloud Enthusiast",
  "BICT Undergraduate @ USJ",
];

const introduction =
  "I'm Dharaka, a developer exploring new technologies and turning ideas into meaningful digital experiences. I'm passionate about continuously learning, building, and growing through technology. Currently an undergraduate at the University of Sri Jayewardenepura, pursuing my journey in technology and software engineering.";

function truncateText(text: string, limit: number) {
  return text.length > limit ? `${text.slice(0, limit).trimEnd()}...` : text;
}

function TechChips({ items }: { items: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item) => (
        <span
          className={`${monoFont} inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#1c1c1c] px-2.5 py-1.5 text-[13px] leading-none text-white/75 transition-colors hover:border-white/20 hover:text-white`}
          key={item}
        >
          {techChipIcons[item]}
          {item}
        </span>
      ))}
    </div>
  );
}

function ContributionPreview({
  contribution,
}: {
  contribution: RealWorldContribution;
}) {
  return (
    <div className="overflow-hidden rounded-[18px] border border-white/10 bg-[#0d0d0d]">
      <div className="flex h-10 items-center gap-1.5 border-b border-white/10 px-3.5">
        <span className="size-2 rounded-full bg-white/20" />
        <span className="size-2 rounded-full bg-white/20" />
        <span className="size-2 rounded-full bg-white/20" />
        <span
          className={`${monoFont} ml-2 min-w-0 flex-1 truncate rounded-md bg-[#1c1c1c] px-2.5 py-1 text-[11px] text-white/55`}
        >
          {contribution.domain}
        </span>
      </div>
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#141414]">
        {contribution.image ? (
          <Image
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            src={contribution.image}
            alt={`${contribution.title} website preview`}
            fill
            sizes="(min-width: 1024px) 680px, 100vw"
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center p-5 text-center">
            <span className="grid size-11 place-items-center rounded-xl border border-white/10 bg-[#1c1c1c] text-white/50">
              <ImageIcon className="size-5" aria-hidden="true" />
            </span>
            <p className="mt-3 text-sm font-medium text-white/75">
              {contribution.title} website preview
            </p>
            <p className="mt-1 text-xs text-white/45">
              Website screenshot coming soon
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default function HomePage() {
  const prefersReducedMotion = useReducedMotion();
  const [showLoader, setShowLoader] = useState(true);
  const [emailCopied, setEmailCopied] = useState(false);
  const pageRef = useRef<HTMLElement>(null);
  const projectsSliderRef = useRef<HTMLDivElement>(null);

  const scrollProjects = (direction: -1 | 1) => {
    const container = projectsSliderRef.current;
    if (!container) return;
    const step = Math.min(420, container.clientWidth * 0.85);
    container.scrollBy({
      left: direction * step,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  const copyEmail = async () => {
    await navigator.clipboard.writeText("deshandm699@gmail.com");
    setEmailCopied(true);
    window.setTimeout(() => setEmailCopied(false), 1800);
  };

  useEffect(() => {
    const timer = window.setTimeout(
      () => setShowLoader(false),
      prefersReducedMotion ? 0 : 450,
    );
    return () => window.clearTimeout(timer);
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (showLoader || prefersReducedMotion || !pageRef.current) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const blurHeading = pageRef.current?.querySelector<HTMLElement>("[data-blur-heading]");
      const blurWords = gsap.utils.toArray<HTMLElement>("[data-blur-word]");
      if (blurHeading && blurWords.length > 0) {
        gsap.fromTo(
          blurWords,
          {
            color: "rgba(255, 255, 255, 0.2)",
            filter: "blur(6px)",
          },
          {
            color: "#ffffff",
            filter: "blur(0px)",
            duration: 0.35,
            stagger: 0.25,
            ease: "none",
            scrollTrigger: {
              trigger: blurHeading,
              start: "top 82%",
              end: "bottom 35%",
              scrub: true,
            },
          },
        );
      }

      gsap.utils.toArray<HTMLElement>("[data-scroll-card]").forEach((card) => {
        gsap.from(card, {
          opacity: 0,
          y: 40,
          duration: 0.6,
          ease: "power2.out",
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
            once: true,
          },
        });
      });
    }, pageRef);

    ScrollTrigger.refresh();

    return () => ctx.revert();
  }, [prefersReducedMotion, showLoader]);

  const latestBlogs = [...blogs]
    .sort((first, second) => second.publishedAt.localeCompare(first.publishedAt))
    .slice(0, 2);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ProfilePage",
          "@id": `${site.url}/#profile`,
          url: site.url,
          mainEntity: { "@id": site.personId },
        }}
      />
      <AnimatePresence>{showLoader && <PortfolioLoader />}</AnimatePresence>

      <motion.main
        ref={pageRef}
        className="min-h-screen overflow-x-clip bg-black text-white antialiased"
        initial={{ opacity: 0 }}
        animate={{ opacity: showLoader ? 0 : 1 }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.35 }}
      >
        {/* 1. HERO (Full-Screen Split: Portrait Left, Description Right) */}
        <section
          id="hero"
          className="mx-auto flex min-h-[100svh] w-full max-w-[1080px] items-center px-5 pt-28 pb-16 sm:px-8"
        >
          <div className="grid w-full items-center gap-10 lg:grid-cols-[380px_minmax(0,1fr)] lg:gap-16">
            {/* Left on desktop / After description on mobile: Portrait with Refined Vertical Fade Mask */}
            <div className="refined-portrait-mask relative order-2 mx-auto h-[280px] w-[220px] overflow-hidden rounded-t-[28px] bg-black sm:h-[340px] sm:w-[260px] lg:order-1 lg:mx-0 lg:h-[500px] lg:w-[380px]">
              <Image
                className="object-cover object-[center_18%]"
                src="/images/portrait.png"
                alt="Dharaka Meth wearing a black and orange polo shirt"
                fill
                quality={100}
                sizes="(min-width: 1024px) 380px, (min-width: 640px) 260px, 220px"
                priority
              />
            </div>

            {/* Right on desktop / First on mobile: Role Marquee, Dual-Tone H1, Bio, CTAs & Status */}
            <div className="order-1 min-w-0 text-center lg:order-2 lg:text-left">
              {/* Discipline / Role Pill Marquee */}
              <div className="refined-marquee-mask mx-auto mb-6 max-w-[460px] overflow-hidden lg:mx-0">
                <div className="refined-marquee-track gap-2.5">
                  {[...roleItems, ...roleItems].map((item, idx) => (
                    <span
                      key={`${item}-${idx}`}
                      className="rounded-full border border-white/10 bg-[#1c1c1c] px-3.5 py-1.5 text-[13px] font-medium text-white/75"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              {/* Dual-Tone Halant H1 with Word-by-Word Blur Reveal */}
              <h1 className="font-editorial text-[52px] leading-[0.92] font-normal sm:text-[72px] lg:text-[88px]">
                <span
                  className="refined-word-reveal text-white/50"
                  style={{ animationDelay: "0.06s" }}
                >
                  Dharaka
                </span>{" "}
                <span
                  className="refined-word-reveal text-white"
                  style={{ animationDelay: "0.18s" }}
                >
                  Meth
                </span>
              </h1>

              <p className="sr-only">
                Aspiring Engineer | Learning &amp; Building Full-Stack Web Applications | Linux &amp; Cloud Enthusiast | BICT Undergraduate @ USJ
              </p>

              {/* Bio */}
              <div
                className="mx-auto mt-6 max-w-[56ch] space-y-4 text-[16px] leading-[1.6] tracking-[-0.02em] text-white/70 sm:text-[17px] lg:mx-0"
                aria-label={introduction}
              >
                <p>
                  I&apos;m Dharaka, a developer exploring new technologies and
                  turning ideas into meaningful digital experiences. I&apos;m
                  passionate about continuously learning, building, and growing
                  through technology.
                </p>
                <p className="text-[15px] text-white/55 sm:text-[16px]">
                  Currently an undergraduate at the{" "}
                  <Image
                    className="mx-1 inline-block size-5 rounded-sm align-text-bottom"
                    src="/usjp.jpg"
                    alt="University of Sri Jayewardenepura"
                    width={20}
                    height={20}
                  />{" "}
                  <a
                    className={`${focusRing} inline rounded-sm text-white underline decoration-white/30 underline-offset-4 transition-colors hover:text-[#cae8bd] hover:decoration-[#cae8bd]`}
                    href="https://www.sjp.ac.lk/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    University of Sri Jayewardenepura
                  </a>
                  , pursuing my journey in technology and software engineering.
                </p>
              </div>

              {/* Dual CTAs */}
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
                <Link
                  className={`refined-btn-sage ${focusRing} inline-flex min-h-12 items-center px-6 text-[15px] font-medium`}
                  href="/projects"
                >
                  <span className="refined-roll">
                    <span>
                      View my work <ArrowUpRight className="size-4 stroke-[1.75]" />
                    </span>
                    <span>
                      View my work <ArrowUpRight className="size-4 stroke-[1.75]" />
                    </span>
                  </span>
                </Link>

                <div className="refined-btn-dark inline-flex min-h-12 items-center overflow-hidden">
                  <a
                    className={`${focusRing} inline-flex min-h-12 items-center gap-2 px-4 text-[15px] font-medium text-white/90 hover:text-white`}
                    href="mailto:deshandm699@gmail.com"
                  >
                    <Mail className="size-4 stroke-[1.75] text-white/60" />
                    deshandm699@gmail.com
                  </a>
                  <button
                    className={`${focusRing} inline-flex min-h-12 cursor-pointer items-center border-l border-white/10 px-3.5 text-white/70 transition-colors hover:bg-white/5 hover:text-[#cae8bd]`}
                    type="button"
                    onClick={copyEmail}
                    aria-label="Copy email address"
                    title="Copy email address"
                  >
                    {emailCopied ? (
                      <Check className="size-4 text-[#cae8bd]" />
                    ) : (
                      <Copy className="size-4 stroke-[1.75]" />
                    )}
                  </button>
                </div>
              </div>

              {/* Internship Status */}
              <div className="mt-6 inline-flex items-center rounded-full border border-white/10 bg-[#141414] px-4 py-1.5 text-[14px] text-white/70">
                <InternshipStatus />
              </div>
            </div>
          </div>
        </section>

        <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8">

          {/* 2. SELECTED WORK / PROJECTS (Full-Screen 3-Column Row) */}
          <section
            id="projects-showcase"
            className="flex min-h-[100svh] scroll-mt-24 flex-col justify-center border-t border-white/10 py-14 sm:py-20"
          >
            <div className="flex min-h-[100svh] flex-col items-center justify-center gap-8 pb-16 text-center">
              <p
                className={`${monoFont} text-[12px] uppercase tracking-[0.16em] text-white/45`}
              >
                Selected work · {selectedProjects.length} projects
              </p>
              <h2
                data-blur-heading
                className="font-editorial mx-auto max-w-[13ch] text-[clamp(3.25rem,8.5vw,7.5rem)] leading-[0.98] font-normal text-white"
              >
                {["Full-stack", "software,", "built", "from", "the", "ground", "up."].map(
                  (word, idx) => (
                    <span
                      key={`${word}-${idx}`}
                      data-blur-word
                      className="mr-[0.24em] inline-block will-change-[color,filter]"
                    >
                      {word}
                    </span>
                  ),
                )}
              </h2>

              <p className="mx-auto max-w-[54ch] text-[16px] leading-relaxed text-white/60 sm:text-[18px]">
                A collection of things I have built while exploring backend
                engineering, thoughtful interfaces, and the systems behind
                them.
              </p>

              <Link
                className={`refined-btn-dark ${focusRing} inline-flex min-h-11 items-center gap-2 px-5 text-[14px] font-medium text-white/90 hover:border-[#cae8bd]/50 hover:text-[#cae8bd]`}
                href="/projects"
              >
                Browse all projects
                <ArrowUpRight className="size-4" />
              </Link>
            </div>

            <div className="mb-5 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => scrollProjects(-1)}
                aria-label="Previous projects"
                className={`${focusRing} grid size-10 cursor-pointer place-items-center rounded-full border border-white/15 bg-[#141414] text-white/75 transition-colors hover:border-[#cae8bd]/50 hover:text-[#cae8bd]`}
              >
                <ArrowLeft className="size-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollProjects(1)}
                aria-label="Next projects"
                className={`${focusRing} grid size-10 cursor-pointer place-items-center rounded-full border border-white/15 bg-[#141414] text-white/75 transition-colors hover:border-[#cae8bd]/50 hover:text-[#cae8bd]`}
              >
                <ArrowRight className="size-4" />
              </button>
            </div>

            <div
              ref={projectsSliderRef}
              className="flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {selectedProjects.map((project, index) => {
                const projectName = project.title.split(" - ")[0];

                return (
                  <article
                    data-scroll-card
                    className="refined-card group flex min-h-[480px] w-[80vw] shrink-0 snap-start flex-col justify-between p-6 sm:min-h-[520px] sm:w-[320px] sm:p-7 lg:w-[356px]"
                    id={`project-${project.slug}`}
                    key={project.slug}
                  >
                    <div>
                      <Link
                        className={`${focusRing} block overflow-hidden rounded-[18px] border border-white/10 bg-[#0d0d0d]`}
                        href={`/projects#${project.slug}`}
                        aria-label={`Explore ${projectName}`}
                      >
                        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#141414]">
                          {project.image ? (
                            <Image
                              className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                              src={project.image}
                              alt={`${projectName} project preview`}
                              fill
                              sizes="(min-width: 1024px) 680px, 100vw"
                            />
                          ) : (
                            <div
                              className={`absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br ${project.accent} text-white`}
                            >
                              <span className="font-editorial text-5xl">
                                {project.mark}
                              </span>
                              <span className="mt-2 text-xs uppercase tracking-[0.2em] text-white/70">
                                Project preview
                              </span>
                            </div>
                          )}
                        </div>
                      </Link>

                      <div className="mt-5 flex items-center justify-between gap-2 text-[12px] text-white/45">
                        <span className={monoFont}>
                          Project {String(index + 1).padStart(2, "0")} /{" "}
                          {String(selectedProjects.length).padStart(2, "0")}
                        </span>
                        <span className={monoFont}>
                          {project.period.join(" — ")}
                        </span>
                      </div>
                      <p className="mt-2 text-[12px] font-medium uppercase tracking-[0.08em] text-white/55">
                        {project.role}
                      </p>
                      <h3 className="font-editorial mt-1.5 text-[26px] leading-[1.15] font-normal text-white">
                        {projectName}
                      </h3>
                      <p className="mt-2 text-[14px] leading-relaxed text-white/65 sm:text-[15px]">
                        {project.description}
                      </p>
                      <div className="mt-4">
                        <TechChips items={project.technologies.slice(0, 4)} />
                      </div>
                    </div>

                    <Link
                      className={`${focusRing} mt-6 inline-flex items-center gap-1.5 text-[14px] font-medium text-[#cae8bd] transition-opacity hover:opacity-80`}
                      href={`/projects#${project.slug}`}
                    >
                      Explore project
                      <ArrowUpRight className="size-4" />
                    </Link>
                  </article>
                );
              })}
            </div>
          </section>
        </div>

        {/* 3. REAL-WORLD CONTRIBUTIONS (Full-Screen Wide Split Showcase — Borderless on #000) */}
        <section
          id="real-world-contributions"
          className="mx-auto flex min-h-[100svh] w-full max-w-[1280px] scroll-mt-24 flex-col justify-center border-t border-white/10 px-5 py-14 sm:px-8 sm:py-20"
        >
          <div className="mb-12 sm:mb-14">
            <p
              className={`${monoFont} mb-2.5 text-[12px] uppercase tracking-[0.14em] text-white/45`}
            >
              Team projects · 2026
            </p>
            <h2 className="font-editorial text-[34px] leading-[1.06] font-normal text-white sm:text-[44px]">
              Contributions
            </h2>
            <p className="mt-3 max-w-[58ch] text-[15px] leading-relaxed text-white/60 sm:text-[16px]">
              Contributing to real-world software projects by collaborating with
              student teams to build practical web solutions that support
              university events and their digital experiences.
            </p>
          </div>

          <div className="divide-y divide-white/10">
            {realWorldContributions.map((contribution, index) => {
              const isReversed = index % 2 === 1;

              return (
                <article
                  data-scroll-card
                  className="group grid items-center gap-8 py-12 first:pt-0 last:pb-0 lg:grid-cols-12 lg:gap-14"
                  key={contribution.id}
                >
                  {/* Text Content (5 cols) */}
                  <div
                    className={`flex flex-col justify-between lg:col-span-5 ${
                      isReversed ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-[12px] text-white/45">
                        <span className={monoFont}>
                          Contribution {String(index + 1).padStart(2, "0")} /{" "}
                          {String(realWorldContributions.length).padStart(
                            2,
                            "0",
                          )}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className={monoFont}>{contribution.period}</span>
                      </div>
                      <p className="mt-2.5 text-[12px] font-medium uppercase tracking-[0.08em] text-white/55">
                        {contribution.role}
                      </p>
                      <div className="mt-2 flex items-center gap-3">
                        {contribution.logo && (
                          <div className="relative size-9 shrink-0 overflow-hidden rounded-lg border border-white/15 bg-white/5">
                            <Image
                              src={contribution.logo}
                              alt={`${contribution.title} logo`}
                              fill
                              sizes="36px"
                              className="object-cover"
                            />
                          </div>
                        )}
                        <h3 className="font-editorial text-[32px] leading-[1.1] font-normal text-white sm:text-[40px]">
                          {contribution.title}
                        </h3>
                      </div>
                      <p className="mt-3.5 max-w-[46ch] text-[15px] leading-relaxed text-white/65 sm:text-[16px]">
                        {contribution.description}
                      </p>
                    </div>

                    <div className="mt-7">
                      <a
                        className={`refined-btn-sage ${focusRing} inline-flex min-h-11 items-center px-5 text-[14px] font-medium`}
                        href={contribution.website}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <span className="refined-roll">
                          <span>
                            Visit {contribution.domain}{" "}
                            <ArrowUpRight className="size-4" />
                          </span>
                          <span>
                            Visit {contribution.domain}{" "}
                            <ArrowUpRight className="size-4" />
                          </span>
                        </span>
                      </a>
                    </div>
                  </div>

                  {/* Balanced Browser-Framed Preview (7 cols — identical aspect-[16/10] for both) */}
                  <a
                    className={`${focusRing} block lg:col-span-7 ${
                      isReversed ? "lg:order-1" : "lg:order-2"
                    }`}
                    href={contribution.website}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Visit ${contribution.domain}`}
                  >
                    <ContributionPreview contribution={contribution} />
                  </a>
                </article>
              );
            })}
          </div>
        </section>

        <div className="mx-auto w-full max-w-[840px] px-5 pb-20 sm:px-6">

          {/* 4. COMMUNITY INVOLVEMENT (Refined Accordion Style) */}
          <section
            id="volunteer"
            className="scroll-mt-24 border-t border-white/10 py-16 sm:py-20"
          >
            <div className="mb-10">
              <h2 className="font-editorial text-[32px] leading-[1.08] font-normal text-white sm:text-[42px]">
                Community Involvement
              </h2>
              <p className="mt-3 max-w-[54ch] text-[15px] leading-relaxed text-white/60 sm:text-[16px]">
                Working with student communities to bring events, technology,
                and ideas to life.
              </p>
            </div>

            <div className="space-y-4">
              {volunteerExperiences.map((organization) => (
                <article
                  data-scroll-card
                  className="refined-card p-5 sm:p-6"
                  key={organization.name}
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-center gap-3.5">
                      {organization.logo && (
                        <div className="relative size-10 shrink-0 overflow-hidden rounded-xl border border-white/15 bg-white/5">
                          <Image
                            src={organization.logo}
                            alt={`${organization.name} logo`}
                            fill
                            sizes="40px"
                            className="object-cover"
                          />
                        </div>
                      )}
                      <h3 className="font-editorial max-w-[34ch] text-[22px] leading-[1.2] font-normal text-white sm:text-[26px]">
                        {organization.name}
                      </h3>
                    </div>
                    {organization.award && (
                      <span className="inline-flex shrink-0 rounded-full border border-[#cae8bd]/30 bg-[#cae8bd]/12 px-3 py-1 text-[12px] font-medium text-[#cae8bd]">
                        {organization.award}
                      </span>
                    )}
                  </div>

                  <div className="mt-4 divide-y divide-white/10">
                    {organization.experiences.map((experience) => (
                      <div
                        className="py-4 first:pt-2 last:pb-0"
                        key={`${experience.role}-${experience.period.join("-")}`}
                      >
                        <VolunteerItem {...experience} />
                      </div>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>

        {/* 5. TECHNOLOGIES / SKILLS (Full-Width Automatic Slider) */}
        <section
          id="skills"
          className="mx-auto w-full max-w-[1280px] scroll-mt-24 px-5 pb-14 sm:px-8 sm:pb-20"
        >
          <div className="border-t border-white/10 pt-14 sm:pt-20 mb-10 sm:mb-12">
            <p
              className={`${monoFont} mb-2 text-[12px] uppercase tracking-[0.14em] text-white/45`}
            >
              Technologies · 01 / 02
            </p>
            <h2 className="font-editorial text-[32px] leading-[1.08] font-normal text-white sm:text-[42px]">
              Tools I use to build useful software.
            </h2>
            <p className="mt-3 max-w-[50ch] text-[15px] leading-relaxed text-white/60 sm:text-[16px]">
              A focused toolkit for backend development, thoughtful
              interfaces, and shipping reliable projects.
            </p>
          </div>

          <div
            data-scroll-card
            className="refined-skills-slider refined-marquee-mask w-full overflow-hidden py-2"
          >
            <div className="refined-skills-track gap-5 pr-5">
              {[...skills, ...skills].map((skill, idx) => {
                const categoryIndex = idx % skills.length;
                const isDuplicate = idx >= skills.length;

                return (
                  <div
                    className="refined-card w-[280px] shrink-0 p-5 sm:w-[320px] sm:p-6"
                    key={`${skill.title}-${idx}`}
                    aria-hidden={isDuplicate || undefined}
                  >
                    <p
                      className={`${monoFont} mb-1 text-[12px] text-[#cae8bd]`}
                    >
                      {String(categoryIndex + 1).padStart(2, "0")}.
                    </p>
                    <h3 className="font-editorial mb-4 text-[22px] leading-[1.2] font-normal text-white">
                      {skill.title}
                    </h3>
                    <TechChips items={skill.items} />
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <div className="mx-auto w-full max-w-[840px] px-5 pb-16 sm:px-6 sm:pb-20">
          {/* 6. LATEST WRITING (Refined Editorial Rows) */}
          <section
            id="latest-writing"
            className="scroll-mt-24 border-t border-white/10 py-14 sm:py-20"
          >
            <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p
                  className={`${monoFont} mb-2 text-[12px] uppercase tracking-[0.14em] text-white/45`}
                >
                  Writing · 02 / 02
                </p>
                <h2 className="font-editorial text-[32px] leading-[1.08] font-normal text-white sm:text-[42px]">
                  Notes from building and learning.
                </h2>
                <p className="mt-3 max-w-[48ch] text-[15px] leading-relaxed text-white/60 sm:text-[16px]">
                  Ideas, discoveries, and practical lessons from my software
                  engineering journey.
                </p>
              </div>
              <Link
                className={`${focusRing} inline-flex items-center gap-1.5 text-[14px] font-medium text-[#cae8bd] transition-opacity hover:opacity-80`}
                href="/blogs"
              >
                Read all writing
                <ArrowUpRight className="size-4" />
              </Link>
            </div>

            <div className="divide-y divide-white/10 border-y border-white/10">
              {latestBlogs.map((blog, index) => (
                <a
                  data-scroll-card
                  className={`${focusRing} group flex items-center justify-between gap-5 py-6 transition-colors`}
                  href={blog.url}
                  key={blog.title}
                  target="_blank"
                  rel="noreferrer"
                >
                  <div className="min-w-0 flex-1">
                    <p className={`${monoFont} text-[12px] text-white/45`}>
                      {String(index + 1).padStart(2, "0")} · {blog.platform} ·{" "}
                      {blog.date}
                    </p>
                    <h3 className="font-editorial mt-2 text-[22px] leading-[1.2] font-normal text-white transition-colors group-hover:text-[#cae8bd] sm:text-[26px]">
                      {truncateText(blog.title, 70)}
                    </h3>
                    <p className="mt-2 max-w-[65ch] text-[14px] leading-relaxed text-white/60 sm:text-[15px]">
                      {truncateText(blog.excerpt, 150)}
                    </p>
                  </div>
                  <span className="grid size-11 shrink-0 place-items-center rounded-full border border-white/15 bg-[#141414] text-white/70 transition-all duration-300 group-hover:border-[#cae8bd] group-hover:text-[#cae8bd]">
                    <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </a>
              ))}
            </div>
          </section>

          {/* 7. CONTACT & FOOTER (Refined 2-Column Split) */}
          <section
            id="contact"
            className="scroll-mt-24 border-t border-white/10 pt-14 sm:pt-20"
          >
            <div className="grid gap-6 md:grid-cols-2">
              {/* Left Pitch Card */}
              <div
                data-scroll-card
                className="flex flex-col justify-between rounded-[24px] border border-white/10 bg-gradient-to-br from-[#1b2418] via-[#141414] to-[#141414] p-7"
              >
                <div>
                  <p
                    className={`${monoFont} mb-3 text-[12px] uppercase tracking-[0.14em] text-[#cae8bd]/80`}
                  >
                    Get in touch · Contact
                  </p>
                  <h2 className="font-editorial text-[36px] leading-[1.02] font-normal text-white sm:text-[44px]">
                    Let&apos;s build something useful.
                  </h2>
                  <p className="mt-4 text-[15px] leading-relaxed text-white/65">
                    I&apos;m open to software engineering internships,
                    collaborations, and conversations about building useful
                    software.
                  </p>
                </div>
                <div className="mt-6 inline-flex w-fit items-center rounded-full border border-white/10 bg-black/40 px-3.5 py-1.5 text-[13px] text-white/75">
                  <InternshipStatus />
                </div>
              </div>

              {/* Right Action Card */}
              <div
                data-scroll-card
                className="refined-card flex flex-col justify-between p-7"
              >
                <div>
                  <h3 className="font-editorial text-[26px] leading-[1.15] font-normal text-white">
                    Have an opportunity or idea?
                  </h3>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-white/60">
                    Send me a note and I&apos;ll get back to you.
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2.5">
                    <a
                      className={`refined-btn-sage ${focusRing} inline-flex min-h-11 items-center gap-2 px-5 text-[14px] font-medium`}
                      href="mailto:deshandm699@gmail.com"
                    >
                      <Mail className="size-4" />
                      Email me
                      <ArrowUpRight className="size-4" />
                    </a>
                    <button
                      className={`refined-btn-dark ${focusRing} inline-flex min-h-11 cursor-pointer items-center gap-2 px-4 text-[14px] font-medium text-white/85`}
                      type="button"
                      onClick={copyEmail}
                      aria-label={
                        emailCopied ? "Email address copied" : "Copy email address"
                      }
                      title={emailCopied ? "Email copied" : "Copy email address"}
                    >
                      {emailCopied ? (
                        <Check className="size-4 text-[#cae8bd]" />
                      ) : (
                        <Copy className="size-4" />
                      )}
                      {emailCopied ? "Copied" : "Copy email"}
                    </button>
                  </div>

                  <div className="mt-6 divide-y divide-white/10 border-t border-white/10">
                    <a
                      className={`${focusRing} flex min-h-11 items-center justify-between gap-4 text-[14px] font-medium text-white/70 transition-colors hover:text-white`}
                      href="https://github.com/DHARAKA-METH"
                      target="_blank"
                      rel="noreferrer"
                    >
                      View GitHub <ArrowUpRight className="size-4" />
                    </a>
                    <a
                      className={`${focusRing} flex min-h-11 items-center justify-between gap-4 text-[14px] font-medium text-white/70 transition-colors hover:text-white`}
                      href="https://www.linkedin.com/in/dharaka-meth-koonkaduwage-821ba4215"
                      target="_blank"
                      rel="noreferrer"
                    >
                      Connect on LinkedIn <ArrowUpRight className="size-4" />
                    </a>
                  </div>
                </div>

                <button
                  className={`refined-btn-dark ${focusRing} mt-5 inline-flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 px-4 text-[14px] font-medium text-white/90`}
                  type="button"
                  onClick={() => window.alert("CV download coming soon.")}
                >
                  <Download className="size-4 stroke-[1.75]" />
                  Download CV
                </button>
              </div>
            </div>

            {/* Footer Bar */}
            <footer className="mt-14 flex flex-col items-center justify-between gap-5 border-t border-white/10 pt-6 text-white/50 sm:flex-row">
              <div className="flex flex-wrap items-center justify-center gap-2 text-white/70">
                <Social href="https://github.com/DHARAKA-METH" label="GitHub">
                  <SiGithub />
                </Social>
                <Social href="https://x.com/DM_DESHAN" label="X">
                  <SiX />
                </Social>
                <Social
                  href="https://www.linkedin.com/in/dharaka-meth-koonkaduwage-821ba4215"
                  label="LinkedIn"
                >
                  <FaLinkedin />
                </Social>
                <Social
                  href="https://www.instagram.com/dharaka__"
                  label="Instagram"
                >
                  <SiInstagram />
                </Social>
              </div>
              <p className="text-center text-[13px] sm:text-left">
                © 2026 Dharaka Meth. All rights reserved.
              </p>
              <button
                className={`${focusRing} inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-sm text-[13px] transition-colors hover:text-[#cae8bd]`}
                type="button"
                onClick={() =>
                  window.scrollTo({
                    top: 0,
                    behavior: prefersReducedMotion ? "auto" : "smooth",
                  })
                }
              >
                Back to top <ArrowUp className="size-3.5 stroke-[1.75]" />
              </button>
            </footer>
          </section>
        </div>
      </motion.main>
    </>
  );
}

type VolunteerExperience = {
  period: string[];
  name?: string;
  role: string;
  description: string;
  website?: string;
};

function VolunteerItem({
  period,
  name,
  role,
  description,
  website,
}: VolunteerExperience) {
  const [isExpanded, setIsExpanded] = useState(false);
  const descriptionId = useId();

  return (
    <div>
      <button
        aria-controls={descriptionId}
        aria-expanded={isExpanded}
        className={`${focusRing} flex w-full cursor-pointer items-start justify-between gap-4 text-left`}
        type="button"
        onClick={() => setIsExpanded((expanded) => !expanded)}
      >
        <div>
          {name && (
            <h4 className="text-[16px] font-medium text-white">{name}</h4>
          )}
          <p className={`${monoFont} mt-0.5 text-[12px] text-white/45`}>
            {period.join(" - ")}
          </p>
          <p className="mt-1 text-[14px] text-white/70">{role}</p>
        </div>
        <span
          className={`grid size-8 shrink-0 place-items-center rounded-full border border-white/15 bg-[#1c1c1c] transition-all duration-300 ${
            isExpanded ? "rotate-45 border-[#cae8bd]/40 text-[#cae8bd]" : "text-white/70"
          }`}
          aria-hidden="true"
        >
          <Plus className="size-4" />
        </span>
      </button>

      <div
        id={descriptionId}
        className={`overflow-hidden transition-all duration-300 ${
          isExpanded ? "mt-3 max-h-[500px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <p className="max-w-[64ch] text-[14px] leading-relaxed text-white/65 sm:text-[15px]">
          {description}
        </p>
        {website && (
          <a
            className={`${focusRing} mt-3 inline-flex items-center gap-1.5 text-[13px] font-medium text-[#cae8bd] transition-opacity hover:opacity-80`}
            href={website}
            target="_blank"
            rel="noreferrer"
          >
            Visit website
            <ArrowUpRight className="size-3.5" />
          </a>
        )}
      </div>
    </div>
  );
}

function Social({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <a
      className={`${focusRing} grid size-10 place-items-center rounded-full border border-white/10 bg-[#141414] transition-all duration-200 hover:border-white/25 hover:text-white [&_svg]:size-[16px]`}
      href={href}
      aria-label={label}
      target="_blank"
      rel="noreferrer"
    >
      {children}
    </a>
  );
}
