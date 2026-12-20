"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  Activity,
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  BadgeCheck,
  Boxes,
  Braces,
  ChevronDown,
  Clock,
  Cpu,
  Database,
  DatabaseBackup,
  HardDrive,
  KeyRound,
  LockKeyhole,
  MapPin,
  Shield,
  ShieldCheck,
  Smartphone,
  TableProperties,
  Users,
  Waypoints,
  Zap,
} from "lucide-react";
import {
  SiCloudinary,
  SiApachekafka,
  SiDart,
  SiDocker,
  SiExpo,
  SiExpress,
  SiFirebase,
  SiFlutter,
  SiHuggingface,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNginx,
  SiNodedotjs,
  SiPostgresql,
  SiReact,
  SiSharp,
  SiSpringboot,
  SiTailwindcss,
  SiTypescript,
  SiUpstash,
  SiYoutube,
} from "react-icons/si";
import { FaJava } from "react-icons/fa6";
import { AnimatePresence, useReducedMotion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PortfolioLoader } from "@/components/ui/portfolio-loader";
import { JsonLd } from "@/components/seo/json-ld";
import { projects } from "@/data/projects";
import { site } from "@/data/site";

const displayFont =
  "[font-family:var(--font-geist-sans)]";

const monoFont = "[font-family:var(--font-geist-mono)]";

const technologyIcons = {
  Java: FaJava,
  "Next.js": SiNextdotjs,
  TypeScript: SiTypescript,
  Firebase: SiFirebase,
  Zod: BadgeCheck,
  Teamwork: Users,
  "React Native": SiReact,
  Expo: SiExpo,
  "Tailwind CSS": SiTailwindcss,
  "Firebase Auth": ShieldCheck,
  "Cloud Firestore": Database,
  "Cloud Functions": Braces,
  "Hugging Face": SiHuggingface,
  Flutter: SiFlutter,
  Dart: SiDart,
  IoT: Cpu,
  GPS: MapPin,
  "Mobile Development": Smartphone,
  "Spring Boot": SiSpringboot,
  JWT: KeyRound,
  MySQL: SiMysql,
  Docker: SiDocker,
  "Apache Kafka": SiApachekafka,
  PostgreSQL: SiPostgresql,
  NGINX: SiNginx,
  Cloudinary: SiCloudinary,
  Microservices: Boxes,
  MongoDB: SiMongodb,
  "Node.js": SiNodedotjs,
  "Express.js": SiExpress,
  "REST APIs": Waypoints,
  Authentication: LockKeyhole,
  "Database Design": DatabaseBackup,
  Arcjet: Shield,
  Upstash: SiUpstash,
  "C#": SiSharp,
  SQL: TableProperties,
  "AWS Lambda": Zap,
  "Amazon S3": HardDrive,
  "Amazon DynamoDB": Database,
  "Amazon Cognito": ShieldCheck,
  "Amazon EventBridge": Clock,
  "Amazon CloudWatch": Activity,
} as const;

const technologyIconColors: Record<keyof typeof technologyIcons, string> = {
  Java: "text-[#F89820]",
  "Next.js": "text-[#111111] dark:text-[#F2F3EE]",
  TypeScript: "text-[#3178C6]",
  Firebase: "text-[#FFCA28]",
  Zod: "text-[#3E67B1]",
  Teamwork: "text-[#7C3AED]",
  "React Native": "text-[#61DAFB]",
  Expo: "text-[#111111] dark:text-[#F2F3EE]",
  "Tailwind CSS": "text-[#06B6D4]",
  "Firebase Auth": "text-[#F59E0B]",
  "Cloud Firestore": "text-[#F97316]",
  "Cloud Functions": "text-[#A855F7]",
  "Hugging Face": "text-[#EAB308]",
  Flutter: "text-[#54C5F8]",
  Dart: "text-[#0175C2]",
  IoT: "text-[#14B8A6]",
  GPS: "text-[#EF4444]",
  "Mobile Development": "text-[#8B5CF6]",
  "Spring Boot": "text-[#6DB33F]",
  JWT: "text-[#CA8A04]",
  MySQL: "text-[#4479A1]",
  Docker: "text-[#2496ED]",
  "Apache Kafka": "text-[#111111] dark:text-[#F2F3EE]",
  PostgreSQL: "text-[#4169E1]",
  NGINX: "text-[#009639]",
  Cloudinary: "text-[#3448C5]",
  Microservices: "text-[#EA580C]",
  MongoDB: "text-[#47A248]",
  "Node.js": "text-[#5FA04E]",
  "Express.js": "text-[#20232A] dark:text-[#E8EAE5]",
  "REST APIs": "text-[#0EA5E9]",
  Authentication: "text-[#EC4899]",
  "Database Design": "text-[#6366F1]",
  Arcjet: "text-[#EA580C]",
  Upstash: "text-[#00A67E]",
  "C#": "text-[#512BD4]",
  SQL: "text-[#2563EB]",
  "AWS Lambda": "text-[#FF9900]",
  "Amazon S3": "text-[#569A31]",
  "Amazon DynamoDB": "text-[#4053D6]",
  "Amazon Cognito": "text-[#DD344C]",
  "Amazon EventBridge": "text-[#FF4F8B]",
  "Amazon CloudWatch": "text-[#FF4F8B]",
};

export default function ProjectSectionPage() {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [expandedProjectSlug, setExpandedProjectSlug] = useState<string | null>(null);
  const directionRef = useRef(1);
  const showcaseRef = useRef<HTMLDivElement>(null);
  const projectCount = projects.length;
  const [showLoader, setShowLoader] = useState(true);
  const [contentReady, setContentReady] = useState(false);
  const [loadedImageUrls, setLoadedImageUrls] = useState<Set<string>>(() => new Set());
  const [visibleImageUrls, setVisibleImageUrls] = useState<Set<string>>(() => new Set());
  const [revealedImageUrls, setRevealedImageUrls] = useState<Set<string>>(() => new Set());
  const pageRef = useRef<HTMLElement>(null);
  const pendingImageReveals = useRef(new Set<string>());

  const markImageLoaded = (imageUrl: string) => {
    setLoadedImageUrls((current) => {
      if (current.has(imageUrl)) return current;
      const next = new Set(current);
      next.add(imageUrl);
      return next;
    });
  };

  const selectProject = (index: number) => {
    if (projectCount === 0) return;

    const nextIndex = (index + projectCount) % projectCount;
    if (nextIndex === activeIndex) return;

    directionRef.current = index > activeIndex ? 1 : -1;
    setExpandedProjectSlug(null);
    setActiveIndex(nextIndex);
    window.history.pushState(null, "", `#${encodeURIComponent(projects[nextIndex].slug)}`);

    const lenis = (
      window as Window & {
        __lenis?: { scrollTo: (target: number, opts?: { immediate?: boolean }) => void };
      }
    ).__lenis;

    if (lenis) {
      lenis.scrollTo(0, { immediate: Boolean(prefersReducedMotion) });
    } else {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
    }
  };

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
      gsap.utils.toArray<HTMLElement>("[data-project-reveal]").forEach((project) => {
        gsap.fromTo(
          project,
          { autoAlpha: 0, y: 16 * directionRef.current },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.3,
            ease: "power3.out",
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-project-gallery]").forEach((gallery) => {
        gsap.fromTo(
          gallery.querySelectorAll<HTMLElement>("[data-project-image]"),
          { autoAlpha: 0, y: 24 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: gallery,
              start: "top 88%",
              once: true,
            },
          },
        );
      });
    }, pageRef);

    return () => context.revert();
  }, [activeIndex, contentReady, prefersReducedMotion]);

  useEffect(() => {
    if (!contentReady) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleUrls = entries
          .filter((entry) => entry.isIntersecting)
          .map((entry) => entry.target.getAttribute("data-image-url"))
          .filter((imageUrl): imageUrl is string => Boolean(imageUrl));

        if (visibleUrls.length === 0) return;
        setVisibleImageUrls((current) => {
          const next = new Set(current);
          visibleUrls.forEach((imageUrl) => next.add(imageUrl));
          return next;
        });
        entries
          .filter((entry) => entry.isIntersecting)
          .forEach((entry) => observer.unobserve(entry.target));
      },
      { threshold: 0.1 },
    );

    pageRef.current
      ?.querySelectorAll<HTMLElement>("[data-image-url]")
      .forEach((image) => observer.observe(image));

    return () => observer.disconnect();
  }, [activeIndex, contentReady]);

  useEffect(() => {
    loadedImageUrls.forEach((imageUrl) => {
      if (
        !visibleImageUrls.has(imageUrl) ||
        revealedImageUrls.has(imageUrl) ||
        pendingImageReveals.current.has(imageUrl)
      ) {
        return;
      }

      pendingImageReveals.current.add(imageUrl);
      // Let the hidden state paint before revealing fast or cached images.
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          pendingImageReveals.current.delete(imageUrl);
          setRevealedImageUrls((current) => {
            if (current.has(imageUrl)) return current;
            const next = new Set(current);
            next.add(imageUrl);
            return next;
          });
        });
      });
    });
  }, [loadedImageUrls, revealedImageUrls, visibleImageUrls]);

  useEffect(() => {
    const selectFromHash = () => {
      let slug = "";

      try {
        slug = decodeURIComponent(window.location.hash.slice(1));
      } catch {
        // Invalid hashes fall back to the first project.
      }

      const foundIndex = projects.findIndex((project) => project.slug === slug);
      const nextIndex = foundIndex >= 0 ? foundIndex : 0;
      setExpandedProjectSlug(null);
      setActiveIndex((currentIndex) => {
        if (nextIndex !== currentIndex) {
          directionRef.current = nextIndex > currentIndex ? 1 : -1;
        }
        return nextIndex;
      });
    };

    selectFromHash();
    window.addEventListener("hashchange", selectFromHash);
    window.addEventListener("popstate", selectFromHash);

    return () => {
      window.removeEventListener("hashchange", selectFromHash);
      window.removeEventListener("popstate", selectFromHash);
    };
  }, []);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          "@id": `${site.url}/projects#projects`,
          name: "Dharaka Meth software projects",
          itemListElement: projects.map((project, position) => ({
            "@type": "ListItem",
            position: position + 1,
            item: {
              "@type": "SoftwareApplication",
              name: project.title,
              description: project.description,
              url: `${site.url}/projects#${project.slug}`,
              sameAs: project.url,
              image: [...project.imageUrls, ...project.extraImageUrls],
              applicationCategory:
                project.slug === "mindspace"
                  ? "HealthApplication"
                  : project.slug === "kazu"
                    ? "UtilitiesApplication"
                    : "WebApplication",
              programmingLanguage: project.technologies,
              author: { "@id": site.personId },
            },
          })),
        }}
      />
      <AnimatePresence onExitComplete={() => setContentReady(true)}>
        {showLoader && <PortfolioLoader />}
      </AnimatePresence>
      {contentReady && (
        <main
          ref={pageRef}
          className="mx-auto flex min-h-[100svh] w-full max-w-[1120px] flex-col px-5 pt-28 pb-16 sm:px-8"
        >
          <section className="flex flex-wrap items-end justify-between gap-4 pt-4 pb-6">
            <div>
              <h1 className="font-editorial text-[44px] leading-[1.02] font-normal text-white sm:text-[56px]">
                Projects
              </h1>
              <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-white/60 sm:text-[16px]">
                My work, my experiments, and my journey of continuous improvement.
              </p>
            </div>
            {projectCount > 0 && (
              <nav aria-label="Project navigation" className="flex items-center gap-2 rounded-full border border-white/10 bg-[#141414] px-2.5 py-1.5">
                <button type="button" onClick={() => selectProject(activeIndex - 1)} className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-full px-3.5 text-[13px] font-medium text-white/75 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#cae8bd]">
                  <ArrowUp className="size-3.5 -rotate-90" aria-hidden="true" />
                  Previous
                </button>
                <span className={`${monoFont} whitespace-nowrap px-1 text-[12px] tracking-[0.12em] text-white/60 tabular-nums`}>
                  {String(activeIndex + 1).padStart(2, "0")} / {String(projectCount).padStart(2, "0")}
                </span>
                <button type="button" onClick={() => selectProject(activeIndex + 1)} className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-full px-3.5 text-[13px] font-medium text-white/75 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#cae8bd]">
                  Next
                  <ArrowDown className="size-3.5 -rotate-90" aria-hidden="true" />
                </button>
              </nav>
            )}
          </section>

          <div ref={showcaseRef} className="relative flex-1 scroll-mt-24 border-t border-white/10">
            <p className="sr-only" role="status" aria-live="polite" aria-atomic="true">
              {projectCount > 0
                ? `Project ${activeIndex + 1} of ${projectCount}: ${projects[activeIndex]?.title}`
                : "No projects available"}
            </p>

            {projects.slice(activeIndex, activeIndex + 1).map((project) => {
              const isDescriptionExpanded = expandedProjectSlug === project.slug;
              const descriptionId = `${project.slug}-description`;

              return (
              <article data-project-reveal className="refined-card mt-8 min-w-0 scroll-mt-24 p-6 sm:p-8" id={project.slug} key={project.slug}>
                <div className="w-full">
                  <p className={`${monoFont} text-[12px] text-white/45`}>
                    {project.period.join(" - ")}
                  </p>
                  <h2 className="font-editorial mt-2 text-[28px] leading-[1.15] font-normal text-balance text-white sm:text-[36px]">
                    {project.title}
                  </h2>
                  <p className="mt-2 text-[14px] font-medium text-white/60">
                    {project.role}
                  </p>
                  <div className="mt-5 space-y-4 text-[15px] leading-7 text-white/70 sm:text-[16px]" id={descriptionId}>
                    <p className={isDescriptionExpanded ? "" : "line-clamp-2"}>{project.description}</p>
                    {isDescriptionExpanded && project.details && <p>{project.details}</p>}
                    {isDescriptionExpanded && project.features && (
                      <p>
                        <span className="font-medium text-white">Features: </span>
                        {project.features}
                      </p>
                    )}
                    {isDescriptionExpanded && project.note && <p>{project.note}</p>}
                  </div>
                  <button
                    aria-controls={descriptionId}
                    aria-expanded={isDescriptionExpanded}
                    className="mt-3 inline-flex cursor-pointer items-center gap-1 rounded-sm text-[14px] font-medium text-[#cae8bd] transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#cae8bd]"
                    type="button"
                    onClick={() => setExpandedProjectSlug(isDescriptionExpanded ? null : project.slug)}
                  >
                    {isDescriptionExpanded ? "Show less" : "Read more"}
                    <ChevronDown
                      aria-hidden="true"
                      className={`size-3.5 stroke-2 transition-transform ${isDescriptionExpanded ? "rotate-180" : ""}`}
                    />
                  </button>
                  {isDescriptionExpanded && project.apiEndpoints && (
                    <section className="mt-8 border-t border-white/10 pt-6" aria-labelledby={`${project.slug}-api-endpoints`}>
                      <h3 id={`${project.slug}-api-endpoints`} className="font-editorial text-[22px] font-normal text-white">
                        API Endpoints
                      </h3>
                      <p className="mt-1.5 text-[14px] leading-6 text-white/55">
                        Paths below are relative to their respective routers.
                      </p>
                      <div className="mt-4 grid gap-x-4 gap-y-3 sm:grid-cols-2">
                        {project.apiEndpoints.map((section) => (
                          <div key={section.title}>
                            <h4 className="text-[14px] font-medium text-white/90">
                              {section.title}
                            </h4>
                            <ul className="mt-1.5 space-y-1.5">
                              {section.endpoints.map((endpoint, index) => (
                                <li className="text-[13px] leading-5 text-white/60" key={`${endpoint.method}-${endpoint.path}-${index}`}>
                                  <code className={`${monoFont} mr-1.5 rounded bg-[#1c1c1c] px-1.5 py-0.5 text-[12px] font-medium text-[#cae8bd]`}>
                                    {endpoint.method} {endpoint.path}
                                  </code>
                                  {endpoint.description}
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </section>
                  )}
                  {isDescriptionExpanded && project.fileStructure && (
                    <section className="mt-8 border-t border-white/10 pt-6" aria-labelledby={`${project.slug}-file-structure`}>
                      <h3 id={`${project.slug}-file-structure`} className="font-editorial text-[22px] font-normal text-white">
                        Project Structure
                      </h3>
                      <p className="mt-1.5 text-[14px] leading-6 text-white/55">
                        Tracked source files and directories in the repository.
                      </p>
                      <div className="mt-4 overflow-x-auto rounded-xl border border-white/10 bg-[#0d0d0d] p-4 sm:p-5">
                        <pre className={`${monoFont} min-w-max text-[12px] leading-5 text-white/75 sm:text-[13px]`}>
                          <code>{project.fileStructure}</code>
                        </pre>
                      </div>
                    </section>
                  )}
                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.technologies.map((technology) => {
                      const TechnologyIcon = technologyIcons[technology as keyof typeof technologyIcons];
                      const iconColor = technologyIconColors[technology as keyof typeof technologyIconColors];

                      return (
                        <span className={`${monoFont} inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#1c1c1c] px-2.5 py-1.5 text-[12px] text-white/80`} key={technology}>
                          {TechnologyIcon && <TechnologyIcon className={`size-3.5 shrink-0 ${iconColor}`} aria-hidden="true" />}
                          {technology}
                        </span>
                      );
                    })}
                  </div>
                  <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
                    <a className="refined-btn-sage inline-flex min-h-11 items-center gap-2 px-5 text-[14px] font-medium" href={project.url} target="_blank" rel="noreferrer">
                      {project.linkLabel}
                      <ArrowUpRight className="size-4 stroke-[1.75]" />
                    </a>
                    {"demoUrl" in project && project.demoUrl && (
                      <a className="refined-btn-dark inline-flex min-h-11 items-center gap-2 px-5 text-[14px] font-medium text-white/85" href={project.demoUrl} target="_blank" rel="noreferrer">
                        <SiYoutube className="size-4" />
                        Demo video
                        <ArrowUpRight className="size-4 stroke-[1.75]" />
                      </a>
                    )}
                  </div>
                </div>

                {project.imageUrls.length > 0 && (
                  <div data-project-gallery className={`mt-8 grid gap-4 sm:gap-5 ${project.screenType === "mobile" ? project.imageUrls.length === 4 ? "grid-cols-2 lg:grid-cols-4" : "grid-cols-2" : "grid-cols-1 sm:grid-cols-2"}`}>
                    {project.imageUrls.map((imageUrl, index) => {
                      const imageRevealed = revealedImageUrls.has(imageUrl);

                      return (
                        <div data-project-image data-image-url={imageUrl} className="group rounded-2xl border border-white/10 bg-[#0d0d0d] p-2 transition-colors hover:border-white/20 sm:p-3" key={imageUrl}>
                          <div className={`relative w-full overflow-hidden rounded-xl ${project.screenType === "mobile" ? "aspect-[9/19]" : "aspect-[4/3]"}`}>
                            <div className={`absolute inset-0 bg-[#1c1c1c] transition-opacity duration-200 motion-reduce:animate-none motion-reduce:transition-none ${imageRevealed ? "opacity-0" : "animate-pulse"}`} aria-hidden="true" />
                            <Image className={`object-contain object-center transition-[opacity,transform] duration-300 ease-out motion-reduce:transition-none ${imageRevealed ? "scale-100 opacity-100" : "scale-[1.015] opacity-0"} group-hover:scale-[1.01] motion-reduce:group-hover:scale-100`} src={imageUrl} alt={`${project.title} screenshot ${index + 1}`} fill sizes={project.imageUrls.length === 4 ? "(min-width: 840px) 190px, 50vw" : "(min-width: 840px) 380px, 100vw"} style={prefersReducedMotion ? undefined : { transitionDelay: `${index * 60}ms` }} onLoad={() => markImageLoaded(imageUrl)} onError={() => markImageLoaded(imageUrl)} />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                {project.extraImageUrls.length > 0 && (
                  <section className="mt-10 border-t border-white/10 pt-8">
                    <h3 className="font-editorial mb-5 text-[22px] font-normal text-white">
                      Architecture &amp; supporting visuals
                    </h3>
                    <div data-project-gallery className="grid grid-cols-1 gap-5">
                      {project.extraImageUrls.map((imageUrl, index) => {
                        const imageRevealed = revealedImageUrls.has(imageUrl);
                        const isWideDiagram = imageUrl.includes("TraceUsage_Architecture");

                        return (
                          <div data-project-image data-image-url={imageUrl} className="group rounded-2xl border border-white/10 bg-[#0d0d0d] p-2" key={`${imageUrl}-${index}`}>
                            <div className={`relative w-full overflow-hidden rounded-xl ${isWideDiagram ? "aspect-[8/3]" : "aspect-[4/3]"}`}>
                              <div className={`absolute inset-0 bg-[#1c1c1c] transition-opacity duration-200 motion-reduce:animate-none motion-reduce:transition-none ${imageRevealed ? "opacity-0" : "animate-pulse"}`} aria-hidden="true" />
                              <Image className={`object-contain object-center transition-[opacity,transform] duration-300 ease-out motion-reduce:transition-none ${imageRevealed ? "scale-100 opacity-100" : "scale-[1.015] opacity-0"} group-hover:scale-[1.01] motion-reduce:group-hover:scale-100`} src={imageUrl} alt={`${project.title} supporting visual ${index + 1}`} fill sizes="(min-width: 840px) 780px, 100vw" style={prefersReducedMotion ? undefined : { transitionDelay: `${index * 60}ms` }} onLoad={() => markImageLoaded(imageUrl)} onError={() => markImageLoaded(imageUrl)} />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </section>
                )}

              </article>
              );
            })}

            {projectCount > 0 && (
              <nav aria-label="Project navigation" className="mt-8 flex items-center justify-between gap-3 rounded-full border border-white/10 bg-[#141414] px-3 py-2">
                <button type="button" onClick={() => selectProject(activeIndex - 1)} className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full px-4 text-[13px] font-medium text-white/75 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#cae8bd]">
                  <ArrowUp className="size-4 -rotate-90" aria-hidden="true" />
                  Previous
                </button>
                <span className={`${monoFont} whitespace-nowrap text-[12px] tracking-[0.12em] text-white/60 tabular-nums`}>
                  {String(activeIndex + 1).padStart(2, "0")} / {String(projectCount).padStart(2, "0")}
                </span>
                <button type="button" onClick={() => selectProject(activeIndex + 1)} className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full px-4 text-[13px] font-medium text-white/75 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#cae8bd]">
                  Next
                  <ArrowDown className="size-4 -rotate-90" aria-hidden="true" />
                </button>
              </nav>
            )}
          </div>
        </main>
      )}
    </>
  );
}
