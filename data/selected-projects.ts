/**
 * Projects featured in the homepage showcase.
 * Keep this curated list separate from `projects.ts`, which powers /projects.
 */
export type SelectedProject = {
  slug: string;
  title: string;
  period: [string, string];
  role: string;
  description: string;
  technologies: string[];
  image?: string;
  mark: string;
  accent: string;
};

export const selectedProjects: SelectedProject[] = [
  {
    slug: "traceusage",
    title: "TraceUsage - API Usage Monitoring Platform",
    period: ["2026", "Present"],
    role: "Full-Stack Developer",
    description:
      "An API and response-field usage monitoring system.",
    technologies: ["Java", "Spring Boot", "Next.js", "TypeScript", "Apache Kafka", "PostgreSQL", "Docker"],
    image: "/mainPage/TraceUsage_Fields_1440x1080.webp",
    mark: "TU",
    accent: "from-[#4338CA] to-[#2563EB]",
  },
  {
    slug: "expiringshare",
    title: "ExpiringShare - Serverless File Sharing Platform",
    period: ["2026", "Present"],
    role: "Full-Stack Developer",
    description:
      "A secure serverless file-sharing app with presigned S3 URLs, link expiration, and download limits.",
    technologies: [
      "Next.js",
      "AWS Lambda",
      "Amazon S3",
      "Amazon DynamoDB",
      "Amazon Cognito",
      "Amazon EventBridge",
      "Amazon CloudWatch",
    ],
    image: "https://res.cloudinary.com/dgpiqnweu/image/upload/v1797776778/exoir_01.webp",
    mark: "ES",
    accent: "from-[#0F766E] to-[#14B8A6]",
  },
  {
    slug: "mindspace",
    title: "MindSpace - Student Wellness Application",
    period: ["Jul 2026", "Aug 2026"],
    role: "Developer",
    description:
      "A student wellness app for mood tracking and support.",
    technologies: ["React Native", "Expo", "TypeScript", "Firebase Auth", "Cloud Firestore", "Cloud Functions", "Hugging Face"],
    image: "https://res.cloudinary.com/dgpiqnweu/image/upload/v1788976231/1.0.png",
    mark: "MS",
    accent: "from-[#595783] to-[#7773A3]",
  },
  {
    slug: "kazu",
    title: "Kazu - IoT Pet Tracking System",
    period: ["Oct 2025", "Dec 2025"],
    role: "Developer",
    description:
      "An IoT system for tracking pets and setting safe zones.",
    technologies: ["Flutter", "Dart", "GPS", "Arduino", "MQTT", "Firebase", "Google Maps"],
    image: "/mainPage/Pet_Details_Screen.png",
    mark: "KZ",
    accent: "from-[#315B7D] to-[#5188A9]",
  },
];
