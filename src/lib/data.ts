import { Experience, Profile, Project, Skill } from "@prisma/client";
import { prisma } from "@/lib/prisma";

export const FALLBACK_PROFILE: Profile = {
  id: "primary",
  name: "Santhapalle Kethan",
  role: "Engineering Student at SRMIST building web apps and core DSA systems",
  intro:
    "I am a student at SRMIST passionate about coding, full-stack web development, and foundational data structures in C and Java.",
  bio: "As an engineering student at SRM Institute of Science and Technology (SRMIST), I enjoy learning how software works from low-level memory structures in C up to full-stack web applications with Java, Spring Boot, Next.js, and PostgreSQL.",
  location: "Tiruchirappalli, India",
  email: "kethans546@gmail.com",
  githubUrl: "https://github.com/kethans546-afk",
  linkedinUrl: "https://www.linkedin.com/in/kethan-s-b160ab382",
  resumeUrl: "/santhapalle-kethan-cv.pdf",
  photoUrl: "/images/avatar.svg",
  statusText: "Open to internships",
  currentlyLearning: ["Next.js 15", "Data Structures in C", "Spring Boot"],
  degree: "B.Tech in Engineering",
  institution: "SRM Institute of Science & Technology (SRMIST)",
  graduationYear: "2029",
  cgpa: null,
  updatedAt: new Date("2026-01-01T00:00:00Z"),
};

export interface PortfolioData {
  profile: Profile;
  projects: Project[];
  skills: Skill[];
  experience: Experience[];
  dbAvailable: boolean;
}

export async function getPortfolioData(): Promise<PortfolioData> {
  if (!process.env.DATABASE_URL) {
    return {
      profile: FALLBACK_PROFILE,
      projects: [],
      skills: [],
      experience: [],
      dbAvailable: false,
    };
  }

  try {
    const [profileRow, projects, skills, experience] = await Promise.all([
      prisma.profile.findFirst(),
      prisma.project.findMany({
        where: { published: true },
        orderBy: [{ featured: "desc" }, { order: "asc" }, { createdAt: "desc" }],
      }),
      prisma.skill.findMany({
        orderBy: [{ group: "asc" }, { order: "asc" }],
      }),
      prisma.experience.findMany({
        orderBy: [{ order: "asc" }],
      }),
    ]);

    return {
      profile: profileRow ?? FALLBACK_PROFILE,
      projects,
      skills,
      experience,
      dbAvailable: true,
    };
  } catch (error) {
    console.error("Failed to fetch portfolio data from database:", error);
    return {
      profile: FALLBACK_PROFILE,
      projects: [],
      skills: [],
      experience: [],
      dbAvailable: false,
    };
  }
}

export async function getProjectDetail(slug: string): Promise<{
  project: Project | null;
  prevProject: Pick<Project, "slug" | "title"> | null;
  nextProject: Pick<Project, "slug" | "title"> | null;
}> {
  if (!process.env.DATABASE_URL) {
    return { project: null, prevProject: null, nextProject: null };
  }

  try {
    const publishedProjects = await prisma.project.findMany({
      where: { published: true },
      orderBy: [{ featured: "desc" }, { order: "asc" }, { createdAt: "desc" }],
    });

    const index = publishedProjects.findIndex((p) => p.slug === slug);
    if (index === -1) {
      return { project: null, prevProject: null, nextProject: null };
    }

    const project = publishedProjects[index];
    const prev = index > 0 ? publishedProjects[index - 1] : null;
    const next = index < publishedProjects.length - 1 ? publishedProjects[index + 1] : null;

    return {
      project,
      prevProject: prev ? { slug: prev.slug, title: prev.title } : null,
      nextProject: next ? { slug: next.slug, title: next.title } : null,
    };
  } catch {
    return { project: null, prevProject: null, nextProject: null };
  }
}

export async function getPublishedProjectSlugs(): Promise<string[]> {
  if (!process.env.DATABASE_URL) return [];
  try {
    const rows = await prisma.project.findMany({
      where: { published: true },
      select: { slug: true },
    });
    return rows.map((r) => r.slug);
  } catch {
    return [];
  }
}
