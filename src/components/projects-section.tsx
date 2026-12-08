"use client";

import type { Project } from "@prisma/client";
import { ArrowUpRight, FolderOpen, Github, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { BentoMotion } from "@/components/motion-tile";

export type SerializedProject = Omit<Project, "createdAt" | "updatedAt"> & {
  createdAt: string;
  updatedAt: string;
};

interface ProjectsSectionProps {
  projects: SerializedProject[];
}

const CATEGORIES = ["All", "Web", "AI/ML", "Other"] as const;

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  const popularTags = useMemo(() => {
    const counts = new Map<string, number>();
    for (const project of projects) {
      for (const tag of project.techStack) {
        counts.set(tag, (counts.get(tag) ?? 0) + 1);
      }
    }
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .slice(0, 6)
      .map(([tag]) => tag);
  }, [projects]);

  const filtered = useMemo(() => {
    return projects.filter((project) => {
      const matchesCat =
        selectedCategory === "All" || project.category === selectedCategory;
      const matchesTag =
        !selectedTag || project.techStack.includes(selectedTag);
      return matchesCat && matchesTag;
    });
  }, [projects, selectedCategory, selectedTag]);

  return (
    <section id="projects" aria-labelledby="projects-heading" className="scroll-mt-24">
      <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="mono-label mb-2">Selected Work</p>
          <h2
            id="projects-heading"
            className="text-2xl font-bold tracking-tight text-[#111111] sm:text-3xl dark:text-[#F4F4F5]"
          >
            Projects from the database
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter projects by category">
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                aria-pressed={active}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? "bg-[#4F46E5] text-white"
                    : "border border-[#E8E8E4] bg-white text-[#6B6B6B] hover:border-[#D0D0C8] hover:text-[#111111] dark:border-[#26262A] dark:bg-[#151517] dark:text-[#A1A1AA] dark:hover:text-[#F4F4F5]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {popularTags.length > 0 && (
        <div
          className="mb-6 flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Filter projects by technology"
        >
          <span className="mono-label mr-1">Tech:</span>
          {popularTags.map((tag) => {
            const active = selectedTag === tag;
            return (
              <button
                key={tag}
                type="button"
                onClick={() => setSelectedTag(active ? null : tag)}
                aria-pressed={active}
                className={`rounded-full px-3 py-1 font-mono text-xs transition-colors ${
                  active
                    ? "bg-[#EEF2FF] font-semibold text-[#4F46E5] ring-1 ring-[#4F46E5] dark:bg-[#312E81]/50 dark:text-[#C7D2FE]"
                    : "border border-[#E8E8E4] bg-white/80 text-[#6B6B6B] hover:text-[#111111] dark:border-[#26262A] dark:bg-[#151517] dark:text-[#A1A1AA] dark:hover:text-[#F4F4F5]"
                }`}
              >
                {tag}
              </button>
            );
          })}
          {selectedTag && (
            <button
              type="button"
              onClick={() => setSelectedTag(null)}
              className="ml-1 text-xs font-medium text-[#4F46E5] hover:underline dark:text-[#A5B4FC]"
            >
              Clear
            </button>
          )}
        </div>
      )}

      {projects.length === 0 ? (
        <div className="bento-tile flex flex-col items-center justify-center py-14 text-center">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EEF2FF] text-[#4F46E5] dark:bg-[#312E81]/50 dark:text-[#A5B4FC]">
            <FolderOpen className="h-6 w-6" aria-hidden="true" />
          </div>
          <h3 className="text-lg font-semibold text-[#111111] dark:text-[#F4F4F5]">
            No projects published yet
          </h3>
          <p className="mt-1.5 max-w-md text-sm text-[#6B6B6B] dark:text-[#A1A1AA]">
            Run <code className="font-mono text-xs">pnpm seed</code> or publish a project from{" "}
            <Link href="/admin" className="font-medium text-[#4F46E5] underline dark:text-[#A5B4FC]">
              /admin
            </Link>{" "}
            to populate the bento grid.
          </p>
        </div>
      ) : filtered.length === 0 ? (
        <div className="bento-tile flex flex-col items-center justify-center py-12 text-center">
          <p className="text-base font-medium text-[#111111] dark:text-[#F4F4F5]">
            No projects match the current filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("All");
              setSelectedTag(null);
            }}
            className="btn-secondary mt-4"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 md:gap-5">
          {filtered.map((project, index) => {
            const isFeatured = project.featured;
            return (
              <BentoMotion
                key={project.id}
                index={index}
                className={isFeatured ? "sm:col-span-2 lg:col-span-2" : "sm:col-span-1 lg:col-span-1"}
              >
                <article className="bento-tile-interactive group relative flex h-full flex-col justify-between overflow-hidden">
                  <div>
                    <div
                      className={`relative mb-5 overflow-hidden rounded-2xl border border-[#E8E8E4] bg-[#F7F7F5] dark:border-[#26262A] dark:bg-[#0B0B0C] ${
                        isFeatured ? "aspect-[16/9]" : "aspect-[16/10]"
                      }`}
                    >
                      <Image
                        src={project.thumbnailUrl}
                        alt={`${project.title} preview`}
                        fill
                        loading="lazy"
                        sizes={
                          isFeatured
                            ? "(max-width: 640px) 100vw, 50vw"
                            : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        }
                        className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    </div>

                    <div className="mb-2 flex items-center justify-between gap-2">
                      <span className="mono-label">{project.category}</span>
                      {isFeatured && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#EEF2FF] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#4F46E5] dark:bg-[#312E81]/60 dark:text-[#C7D2FE]">
                          <Sparkles className="h-3 w-3" aria-hidden="true" />
                          Featured
                        </span>
                      )}
                    </div>

                    <h3 className="text-lg font-bold tracking-tight text-[#111111] dark:text-[#F4F4F5]">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="after:absolute after:inset-0 focus:outline-none"
                      >
                        {project.title}
                      </Link>
                    </h3>

                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#6B6B6B] dark:text-[#A1A1AA]">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-5 space-y-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.techStack.slice(0, isFeatured ? 5 : 3).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-[#E8E8E4] bg-[#F7F7F5] px-2.5 py-0.5 font-mono text-[11px] text-[#404040] dark:border-[#26262A] dark:bg-[#0B0B0C] dark:text-[#D4D4D8]"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.techStack.length > (isFeatured ? 5 : 3) && (
                        <span className="rounded-full px-2 py-0.5 font-mono text-[11px] text-[#6B6B6B] dark:text-[#A1A1AA]">
                          +{project.techStack.length - (isFeatured ? 5 : 3)}
                        </span>
                      )}
                    </div>

                    <div className="relative z-10 flex items-center justify-between border-t border-[#E8E8E4] pt-3.5 dark:border-[#26262A]">
                      <div className="flex items-center gap-3">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#4F46E5] hover:underline dark:text-[#A5B4FC]"
                          >
                            <span>Live</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        )}
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#6B6B6B] hover:text-[#111111] dark:text-[#A1A1AA] dark:hover:text-[#F4F4F5]"
                          >
                            <Github className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>GitHub</span>
                          </a>
                        )}
                      </div>

                      <span className="font-mono text-[11px] text-[#6B6B6B] transition-colors group-hover:text-[#4F46E5] dark:text-[#A1A1AA] dark:group-hover:text-[#A5B4FC]">
                        Details &rarr;
                      </span>
                    </div>
                  </div>
                </article>
              </BentoMotion>
            );
          })}
        </div>
      )}
    </section>
  );
}
