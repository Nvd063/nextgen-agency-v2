
export type Job = {
  id: string;
  title: string;
  department: string;
  type: string;
  location: string;
  status: "open" | "closed";
  datePosted?: string;
  deadline: string | null;
  description: string;
  requirements: string[];
};

export const jobs: Job[] = [
  {
    id: "full-stack-developer",
    title: "Full Stack Developer",
    department: "Web Development",
    type: "Full-time",
    location: "Pakistan",
    status: "open",
    datePosted: "2026-12-14",
    deadline: "2027-01-10",
    description:
      "Build scalable web applications, modern interfaces and secure backend systems.",
    requirements: [
      "React, Next.js and TypeScript",
      "Node.js and REST APIs",
      "PostgreSQL or MongoDB",
      "Responsive UI development",
      "Git and deployment workflows",
    ],
  },
  {
    id: "ai-automation-developer",
    title: "AI & Automation Developer",
    department: "AI",
    type: "Full-time",
    location: "Pakistan",
    status: "open",
    datePosted: "2026-12-14",
    deadline: "2027-01-15",
    description:
      "Develop intelligent AI agents, automation workflows and AI-powered business solutions.",
    requirements: [
      "Python and FastAPI",
      "LLMs and AI agent development",
      "LangChain or LangGraph",
      "RAG and vector databases",
      "n8n and API integrations",
    ],
  },
  {
    id: "business-development-executive",
    title: "Business Development Executive",
    department: "Business Development",
    type: "Full-time",
    location: "Pakistan",
    status: "open",
    datePosted: "2026-12-14",
    deadline: "2027-01-05",
    description:
      "Identify business opportunities, engage international clients and convert leads into projects.",
    requirements: [
      "Strong English communication",
      "Lead generation and client acquisition",
      "LinkedIn and freelance platforms",
      "Software services understanding",
      "Negotiation and deal closing",
    ],
  },
  {
    id: "shopify-developer",
    title: "Shopify Developer",
    department: "Web Development",
    type: "Full-time",
    location: "Pakistan",
    status: "open",
    datePosted: "2026-12-14",
    deadline: "2027-01-12",
    description:
      "Develop high-performance Shopify stores and customized e-commerce experiences.",
    requirements: [
      "Shopify Liquid and Online Store 2.0",
      "HTML, CSS and JavaScript",
      "Shopify APIs and integrations",
      "Store performance optimization",
      "Responsive e-commerce design",
    ],
  },
  {
    id: "mobile-app-developer",
    title: "Mobile App Developer",
    department: "App Development",
    type: "Full-time",
    location: "Pakistan",
    status: "closed",
    deadline: null,
    description:
      "Build cross-platform mobile applications with modern architecture.",
    requirements: [
      "Flutter or React Native",
      "Dart or TypeScript",
      "Firebase and REST APIs",
      "Mobile application deployment",
    ],
  },
  {
    id: "graphic-designer",
    title: "Graphic Designer",
    department: "Graphic Design",
    type: "Full-time",
    location: "Pakistan",
    status: "closed",
    deadline: null,
    description:
      "Create professional brand identities, digital assets and engaging visual experiences.",
    requirements: [
      "Adobe Photoshop and Illustrator",
      "Figma",
      "Brand identity design",
      "Strong visual portfolio",
    ],
  },
  {
    id: "video-editor",
    title: "Video Editor",
    department: "Video Editing",
    type: "Full-time",
    location: "Pakistan",
    status: "closed",
    deadline: null,
    description:
      "Produce professional promotional videos and digital marketing content.",
    requirements: [
      "Adobe Premiere Pro",
      "After Effects",
      "Motion graphics",
      "Short-form video editing",
    ],
  },
  {
    id: "social-media-marketing",
    title: "Social Media Marketing Specialist",
    department: "Social Media Marketing",
    type: "Full-time",
    location: "Pakistan",
    status: "closed",
    deadline: null,
    description:
      "Manage digital campaigns, social media strategies and brand growth.",
    requirements: [
      "Meta Ads Manager",
      "Google Ads",
      "Content strategy",
      "Campaign analytics",
      "Lead generation",
    ],
  },
];

export function isJobOpen(
  job: Job,
  now: number
): boolean {
  if (job.status !== "open") return false;

  if (job.datePosted) {
    const publicationDate = Date.parse(
      `${job.datePosted}T00:00:00+05:00`
    );

    if (
      !Number.isFinite(publicationDate) ||
      now < publicationDate
    ) {
      return false;
    }
  }

  if (!job.deadline) return true;

  const deadline = Date.parse(
    `${job.deadline}T23:59:59.999+05:00`
  );

  return Number.isFinite(deadline) && now <= deadline;
}
