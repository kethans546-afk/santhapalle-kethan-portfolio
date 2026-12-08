import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, Github } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { getPortfolioData, getProjectDetail, getPublishedProjectSlugs } from "@/lib/data";

export const revalidate = 3600;

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const slugs = await getPublishedProjectSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const { project } = await getProjectDetail(slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: `${project.title} — Santhapalle Kethan`,
      description: project.summary,
      images: [
        {
          url: project.thumbnailUrl,
          width: 1200,
          height: 750,
          alt: `${project.title} preview`,
        },
      ],
    },
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const [{ project, prevProject, nextProject }, { profile }] = await Promise.all([
    getProjectDetail(slug),
    getPortfolioData(),
  ]);

  if (!project) {
    notFound();
  }

  const gallery =
    project.images.length > 0 ? project.images : [project.thumbnailUrl];

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar initials="SK" resumeUrl={profile.resumeUrl} />

      <main
        id="main-content"
        className="mx-auto w-full max-w-5xl flex-1 space-y-6 px-4 py-8 sm:px-6 md:py-12"
      >
        <div>
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#6B6B6B] transition-colors hover:text-[#4F46E5] dark:text-[#A1A1AA] dark:hover:text-[#A5B4FC]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to all projects</span>
          </Link>
        </div>

        {/* Header Tile */}
        <article className="space-y-6">
          <div className="bento-tile">
            <div className="flex flex-wrap items-center gap-2">
              <span className="mono-label">{project.category}</span>
              {project.featured && (
                <span className="rounded-full bg-[#EEF2FF] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#4F46E5] dark:bg-[#312E81]/60 dark:text-[#C7D2FE]">
                  Featured
                </span>
              )}
            </div>

            <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#111111] sm:text-5xl dark:text-[#F4F4F5]">
              {project.title}
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#6B6B6B] sm:text-lg dark:text-[#A1A1AA]">
              {project.summary}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <span>Live Demo</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>View Source</span>
                </a>
              )}
            </div>
          </div>

          {/* Primary Preview Image */}
          <div className="bento-tile overflow-hidden p-3 md:p-4">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#E8E8E4] bg-[#F7F7F5] dark:border-[#26262A] dark:bg-[#0B0B0C]">
              <Image
                src={project.thumbnailUrl}
                alt={`${project.title} primary screenshot`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 960px"
                className="object-cover"
              />
            </div>
          </div>

          {/* Problem & Solution */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
            <section className="bento-tile">
              <span className="mono-label">The Problem</span>
              <p className="mt-3 text-sm leading-relaxed text-[#404040] sm:text-base dark:text-[#D4D4D8]">
                {project.problem}
              </p>
            </section>

            <section className="bento-tile-tint">
              <span className="mono-label text-[#4F46E5] dark:text-[#A5B4FC]">
                The Solution
              </span>
              <p className="mt-3 text-sm leading-relaxed text-[#111111] sm:text-base dark:text-[#F4F4F5]">
                {project.solution}
              </p>
            </section>
          </div>

          {/* Key Features & Tech Stack */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
            <section className="bento-tile md:col-span-2">
              <span className="mono-label">Key Features</span>
              <ul className="mt-4 space-y-2.5">
                {project.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[#404040] dark:text-[#D4D4D8]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#4F46E5] dark:text-[#A5B4FC]"
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="bento-tile">
              <span className="mono-label">Tech Stack</span>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-[#E8E8E4] bg-[#F7F7F5] px-3 py-1 font-mono text-xs font-medium text-[#111111] dark:border-[#26262A] dark:bg-[#0B0B0C] dark:text-[#F4F4F5]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </section>
          </div>

          {/* Detailed Markdown Overview */}
          <section className="bento-tile">
            <span className="mono-label">Overview &amp; Architecture</span>
            <div className="markdown-content mt-3">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>{project.description}</ReactMarkdown>
            </div>
          </section>

          {/* Additional Screenshots */}
          {gallery.length > 1 && (
            <section className="bento-tile">
              <span className="mono-label">Screenshots</span>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {gallery.map((imgUrl, idx) => (
                  <div
                    key={`${imgUrl}-${idx}`}
                    className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-[#E8E8E4] bg-[#F7F7F5] dark:border-[#26262A] dark:bg-[#0B0B0C]"
                  >
                    <Image
                      src={imgUrl}
                      alt={`${project.title} screenshot ${idx + 1}`}
                      fill
                      loading="lazy"
                      sizes="(max-width: 640px) 100vw, 480px"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            </section>
          )}
        </article>

        {/* Previous / Next Project Navigation */}
        <nav
          aria-label="Adjacent projects"
          className="grid grid-cols-1 gap-4 pt-4 sm:grid-cols-2 md:gap-5"
        >
          {prevProject ? (
            <Link
              href={`/projects/${prevProject.slug}`}
              className="bento-tile-interactive flex items-center justify-between"
            >
              <div>
                <span className="mono-label">Previous</span>
                <p className="mt-1 font-semibold text-[#111111] dark:text-[#F4F4F5]">
                  {prevProject.title}
                </p>
              </div>
              <ArrowLeft className="h-4 w-4 text-[#4F46E5] dark:text-[#A5B4FC]" aria-hidden="true" />
            </Link>
          ) : (
            <div className="hidden sm:block" />
          )}

          {nextProject ? (
            <Link
              href={`/projects/${nextProject.slug}`}
              className="bento-tile-interactive flex items-center justify-between"
            >
              <div>
                <span className="mono-label">Next</span>
                <p className="mt-1 font-semibold text-[#111111] dark:text-[#F4F4F5]">
                  {nextProject.title}
                </p>
              </div>
              <ArrowRight className="h-4 w-4 text-[#4F46E5] dark:text-[#A5B4FC]" aria-hidden="true" />
            </Link>
          ) : (
            <div className="hidden sm:block" />
          )}
        </nav>
      </main>

      <Footer name={profile.name} />
    </div>
  );
}
