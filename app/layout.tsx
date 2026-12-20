import type { Metadata } from "next";
import { Geist, Geist_Mono, Halant } from "next/font/google";
import { SiteNavigation } from "@/components/layout/site-navigation";
import { SmoothScroll } from "@/components/smooth-scroll";
import { JsonLd } from "@/components/seo/json-ld";
import { ThemeProvider } from "@/components/theme-provider";
import { site } from "@/data/site";
import "./globals.css";

const halant = Halant({
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
  variable: "--font-halant",
});

const geistSans = Geist({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist-sans",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Dharaka Meth | Aspiring Backend Developer",
    template: "%s | Dharaka Meth",
  },
  description:
    "Portfolio of Dharaka Meth, an undergraduate developer exploring backend engineering, DevOps, cloud technologies, and meaningful digital experiences.",
  applicationName: "Dharaka Meth Portfolio",
  authors: [{ name: "Dharaka Meth" }],
  creator: "Dharaka Meth",
  publisher: "Dharaka Meth",
  keywords: [
    "Dharaka",
    "Dharaka Meth",
    "Backend Developer",
    "Linux",
    "Software Engineer",
    "Next.js",
    "Java",
    "Sri Lanka",
  ],
  category: "technology",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  openGraph: {
    title: "Dharaka Meth | Aspiring Backend Developer",
    description:
      "A software developer and Linux enthusiast exploring new technologies through projects, technical writing, and continuous learning.",
    siteName: "Dharaka Meth Portfolio",
    locale: "en_US",
    type: "website",
    url: site.url,
    images: [{ url: "/profile.png", alt: "Dharaka Meth" }],
  },
  twitter: {
    card: "summary",
    title: "Dharaka Meth | Aspiring Backend Developer",
    description:
      "A software developer and Linux enthusiast exploring new technologies through projects, technical writing, and continuous learning.",
    images: ["/profile.png"],
  },
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": site.personId,
        name: "Dharaka Meth",
        url: site.url,
        image: `${site.url}/profile.png`,
        jobTitle: "Aspiring Backend Developer",
        sameAs: site.profiles,
        knowsAbout: [
          "Java",
          "Spring Boot",
          "Next.js",
          "Docker",
          "Microservices",
          "Firebase",
          "React Native",
          "Flutter",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: site.name,
        description: site.description,
        publisher: { "@id": site.personId },
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`dark h-full antialiased ${halant.variable} ${geistSans.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col bg-[#000000] text-white transition-colors duration-300 selection:bg-[#cae8bd]/25 selection:text-[#cae8bd]">
        <JsonLd data={structuredData} />
        <ThemeProvider>
          <SmoothScroll />
          <SiteNavigation />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
