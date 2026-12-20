"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Briefcase, Home } from "lucide-react";

export function SiteNavigation() {
  const pathname = usePathname();

  const isHome = pathname === "/" || pathname === "/hero";
  const isProjects = pathname === "/projects";
  const isBlogs = pathname === "/blogs";

  return (
    <header
      className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] left-1/2 z-50 w-fit max-w-[calc(100%-1.5rem)] -translate-x-1/2"
      aria-label="Site navigation"
    >
      <nav
        className="refined-glass-nav flex items-center gap-1 rounded-[80px] px-2.5 py-2"
        aria-label="Primary navigation"
      >
        <Link
          className={`inline-flex min-h-9 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#cae8bd] ${
            isHome
              ? "bg-white/12 text-white"
              : "text-white/60 hover:bg-white/6 hover:text-white"
          }`}
          href="/"
          aria-current={isHome ? "page" : undefined}
        >
          <Home className="size-3.5 stroke-[1.75]" aria-hidden="true" />
          <span>Home</span>
        </Link>

        <Link
          className={`inline-flex min-h-9 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#cae8bd] ${
            isProjects
              ? "bg-white/12 text-white"
              : "text-white/60 hover:bg-white/6 hover:text-white"
          }`}
          href="/projects"
          aria-current={isProjects ? "page" : undefined}
        >
          <Briefcase className="size-3.5 stroke-[1.75]" aria-hidden="true" />
          <span>Projects</span>
        </Link>

        <Link
          className={`inline-flex min-h-9 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#cae8bd] ${
            isBlogs
              ? "bg-white/12 text-white"
              : "text-white/60 hover:bg-white/6 hover:text-white"
          }`}
          href="/blogs"
          aria-current={isBlogs ? "page" : undefined}
        >
          <BookOpen className="size-3.5 stroke-[1.75]" aria-hidden="true" />
          <span>Blog</span>
        </Link>
      </nav>
    </header>
  );
}
