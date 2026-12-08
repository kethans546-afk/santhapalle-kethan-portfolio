import {
  ArrowRight,
  Award,
  Briefcase,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
} from "lucide-react";
import Image from "next/image";
import { ContactSection } from "@/components/contact-section";
import { Footer } from "@/components/footer";
import { LocalTime } from "@/components/local-time";
import { BentoMotion } from "@/components/motion-tile";
import { Navbar } from "@/components/navbar";
import { ProjectsSection, SerializedProject } from "@/components/projects-section";
import { getPortfolioData } from "@/lib/data";

export const revalidate = 3600;

const SKILL_GROUP_ORDER = ["Frontend", "Backend", "Databases", "Tools", "Languages"];

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] ?? ""}${parts[parts.length - 1][0] ?? ""}`.toUpperCase();
}

export default async function HomePage() {
  const { profile, projects, skills, experience } = await getPortfolioData();
  const initials = getInitials(profile.name);

  const serializedProjects: SerializedProject[] = projects.map((p) => ({
    ...p,
    createdAt: p.createdAt.toISOString(),
    updatedAt: p.updatedAt.toISOString(),
  }));

  const groupedSkillsMap = new Map<string, typeof skills>();
  for (const skill of skills) {
    const bucket = groupedSkillsMap.get(skill.group) ?? [];
    bucket.push(skill);
    groupedSkillsMap.set(skill.group, bucket);
  }
  const orderedGroups = Array.from(groupedSkillsMap.keys()).sort((a, b) => {
    const idxA = SKILL_GROUP_ORDER.indexOf(a);
    const idxB = SKILL_GROUP_ORDER.indexOf(b);
    if (idxA !== -1 && idxB !== -1) return idxA - idxB;
    if (idxA !== -1) return -1;
    if (idxB !== -1) return 1;
    return a.localeCompare(b);
  });

  const certCount = experience.filter((e) => e.type === "CERT").length;
  const uniqueTechCount = new Set(skills.map((s) => s.name)).size;

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar initials={initials} resumeUrl={profile.resumeUrl} />

      <main
        id="main-content"
        className="mx-auto w-full max-w-6xl flex-1 space-y-16 px-4 py-8 sm:px-6 md:py-12"
      >
        {/* HERO BENTO */}
        <section aria-label="Hero introduction">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 md:gap-5">
            {/* Large Hero Tile */}
            <BentoMotion index={0} className="sm:col-span-2 lg:col-span-2 lg:row-span-2">
              <div className="bento-tile flex h-full flex-col justify-between">
                <div>
                  <span className="mono-label inline-flex items-center gap-2 rounded-full border border-[#E8E8E4] bg-[#F7F7F5] px-3 py-1 dark:border-[#26262A] dark:bg-[#0B0B0C]">
                    Portfolio · 2026
                  </span>
                  <h1 className="mt-5 text-[clamp(2.5rem,4.5vw,4.5rem)] font-bold leading-[1.04] tracking-tight text-[#111111] dark:text-[#F4F4F5]">
                    {profile.name}
                  </h1>
                  <p className="mt-4 text-lg font-semibold leading-snug text-[#4F46E5] sm:text-xl dark:text-[#A5B4FC]">
                    {profile.role}
                  </p>
                  <p className="mt-4 max-w-xl text-base leading-relaxed text-[#6B6B6B] dark:text-[#A1A1AA]">
                    {profile.intro}
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a href="#projects" className="btn-primary">
                    <span>View Projects</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a href="#contact" className="btn-secondary">
                    <span>Contact Me</span>
                  </a>
                </div>
              </div>
            </BentoMotion>

            {/* Profile Photo Tile */}
            <BentoMotion index={1} className="col-span-1">
              <div className="bento-tile-interactive flex h-full flex-col items-center justify-center">
                {profile.photoUrl ? (
                  <div className="relative aspect-square w-full max-w-[180px] overflow-hidden rounded-[20px] border border-[#E8E8E4] bg-[#EEF2FF] dark:border-[#26262A] dark:bg-[#1E1B4B]/40">
                    <Image
                      src={profile.photoUrl}
                      alt={`${profile.name} portrait`}
                      fill
                      priority
                      sizes="(max-width: 640px) 180px, 180px"
                      className="object-cover"
                    />
                  </div>
                ) : (
                  <div
                    aria-label={`${profile.name} initials`}
                    className="flex aspect-square w-full max-w-[180px] items-center justify-center rounded-[20px] bg-[#EEF2FF] text-4xl font-bold tracking-wider text-[#4F46E5] dark:bg-[#312E81]/60 dark:text-[#C7D2FE]"
                  >
                    {initials}
                  </div>
                )}
              </div>
            </BentoMotion>

            {/* Status Tile */}
            <BentoMotion index={2} className="col-span-1">
              <div className="bento-tile-interactive flex h-full flex-col justify-between">
                <span className="mono-label">Status</span>
                <div className="mt-4">
                  <div className="inline-flex items-center gap-2.5 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1.5 text-sm font-semibold text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-950/50 dark:text-emerald-300">
                    <span
                      className="h-2.5 w-2.5 rounded-full bg-emerald-500 ring-4 ring-emerald-500/20"
                      aria-hidden="true"
                    />
                    <span>{profile.statusText}</span>
                  </div>
                  <p className="mt-3 text-xs text-[#6B6B6B] dark:text-[#A1A1AA]">
                    SWE &amp; Applied AI/ML roles
                  </p>
                </div>
              </div>
            </BentoMotion>

            {/* Location & Local Time Tile */}
            <BentoMotion index={3} className="col-span-1">
              <div className="bento-tile-interactive flex h-full flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="mono-label">Location</span>
                  <MapPin className="h-4 w-4 text-[#4F46E5] dark:text-[#A5B4FC]" aria-hidden="true" />
                </div>
                <div className="mt-4 space-y-1">
                  <p className="text-base font-semibold text-[#111111] dark:text-[#F4F4F5]">
                    {profile.location}
                  </p>
                  <LocalTime />
                </div>
              </div>
            </BentoMotion>

            {/* Social Links Tile */}
            <BentoMotion index={4} className="col-span-1">
              <div className="bento-tile-interactive flex h-full flex-col justify-between">
                <span className="mono-label">Connect</span>
                <div className="mt-4 grid grid-cols-3 gap-2">
                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="flex flex-col items-center justify-center gap-1.5 rounded-2xl border border-[#E8E8E4] bg-[#F7F7F5] py-3 text-xs font-medium text-[#111111] transition-colors hover:border-[#4F46E5] hover:text-[#4F46E5] dark:border-[#26262A] dark:bg-[#0B0B0C] dark:text-[#F4F4F5] dark:hover:border-[#818CF8]"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={profile.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="flex flex-col items-center justify-center gap-1.5 rounded-2xl border border-[#E8E8E4] bg-[#F7F7F5] py-3 text-xs font-medium text-[#111111] transition-colors hover:border-[#4F46E5] hover:text-[#4F46E5] dark:border-[#26262A] dark:bg-[#0B0B0C] dark:text-[#F4F4F5] dark:hover:border-[#818CF8]"
                  >
                    <Linkedin className="h-4 w-4" aria-hidden="true" />
                    <span>LinkedIn</span>
                  </a>
                  <a
                    href={`mailto:${profile.email}`}
                    aria-label="Email"
                    className="flex flex-col items-center justify-center gap-1.5 rounded-2xl border border-[#E8E8E4] bg-[#F7F7F5] py-3 text-xs font-medium text-[#111111] transition-colors hover:border-[#4F46E5] hover:text-[#4F46E5] dark:border-[#26262A] dark:bg-[#0B0B0C] dark:text-[#F4F4F5] dark:hover:border-[#818CF8]"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Email</span>
                  </a>
                </div>
              </div>
            </BentoMotion>
          </div>
        </section>

        {/* ABOUT BENTO ROW */}
        <section id="about" aria-labelledby="about-heading" className="scroll-mt-24">
          <div className="mb-6">
            <p className="mono-label mb-2">Background</p>
            <h2
              id="about-heading"
              className="text-2xl font-bold tracking-tight text-[#111111] sm:text-3xl dark:text-[#F4F4F5]"
            >
              About &amp; Education
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 md:gap-5">
            {/* Bio Tile */}
            <BentoMotion index={0} className="sm:col-span-2 lg:col-span-2">
              <div className="bento-tile-interactive flex h-full flex-col justify-between">
                <span className="mono-label">Bio</span>
                <p className="mt-4 text-base leading-relaxed text-[#404040] dark:text-[#D4D4D8]">
                  {profile.bio}
                </p>
              </div>
            </BentoMotion>

            {/* Education Tile */}
            <BentoMotion index={1} className="sm:col-span-2 lg:col-span-2">
              <div className="bento-tile-interactive flex h-full flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="mono-label">Education</span>
                  <GraduationCap
                    className="h-4 w-4 text-[#4F46E5] dark:text-[#A5B4FC]"
                    aria-hidden="true"
                  />
                </div>
                <div className="mt-4">
                  <h3 className="text-lg font-bold text-[#111111] dark:text-[#F4F4F5]">
                    {profile.degree}
                  </h3>
                  <p className="mt-1 text-sm text-[#6B6B6B] dark:text-[#A1A1AA]">
                    {profile.institution}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="rounded-full border border-[#E8E8E4] bg-[#F7F7F5] px-3 py-1 font-mono text-xs text-[#111111] dark:border-[#26262A] dark:bg-[#0B0B0C] dark:text-[#F4F4F5]">
                      Class of {profile.graduationYear}
                    </span>
                    {profile.cgpa && (
                      <span className="rounded-full bg-[#EEF2FF] px-3 py-1 font-mono text-xs font-semibold text-[#4F46E5] dark:bg-[#312E81]/60 dark:text-[#C7D2FE]">
                        CGPA {profile.cgpa}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </BentoMotion>

            {/* Currently Learning Tile */}
            <BentoMotion index={2} className="sm:col-span-1 lg:col-span-2">
              <div className="bento-tile-tint flex h-full flex-col justify-between">
                <span className="mono-label text-[#4F46E5] dark:text-[#A5B4FC]">
                  Currently Learning
                </span>
                <div className="mt-4 flex flex-wrap gap-2">
                  {profile.currentlyLearning.map((topic) => (
                    <span
                      key={topic}
                      className="rounded-full border border-[#C7D2FE] bg-white px-3.5 py-1.5 text-sm font-semibold text-[#111111] dark:border-[#312E81] dark:bg-[#151517] dark:text-[#F4F4F5]"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </div>
            </BentoMotion>

            {/* Stats Tile */}
            <BentoMotion index={3} className="sm:col-span-1 lg:col-span-2">
              <div className="bento-tile-interactive grid h-full grid-cols-3 divide-x divide-[#E8E8E4] text-center dark:divide-[#26262A]">
                <div className="flex flex-col justify-center px-2">
                  <span className="text-2xl font-bold tracking-tight text-[#111111] sm:text-3xl dark:text-[#F4F4F5]">
                    {projects.length}
                  </span>
                  <span className="mono-label mt-1">Projects</span>
                </div>
                <div className="flex flex-col justify-center px-2">
                  <span className="text-2xl font-bold tracking-tight text-[#111111] sm:text-3xl dark:text-[#F4F4F5]">
                    {uniqueTechCount}
                  </span>
                  <span className="mono-label mt-1">Technologies</span>
                </div>
                <div className="flex flex-col justify-center px-2">
                  <span className="text-2xl font-bold tracking-tight text-[#111111] sm:text-3xl dark:text-[#F4F4F5]">
                    {certCount}
                  </span>
                  <span className="mono-label mt-1">Certs</span>
                </div>
              </div>
            </BentoMotion>
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <ProjectsSection projects={serializedProjects} />

        {/* SKILLS SECTION */}
        <section id="skills" aria-labelledby="skills-heading" className="scroll-mt-24">
          <div className="mb-6">
            <p className="mono-label mb-2">Capabilities</p>
            <h2
              id="skills-heading"
              className="text-2xl font-bold tracking-tight text-[#111111] sm:text-3xl dark:text-[#F4F4F5]"
            >
              Skills &amp; Stack
            </h2>
          </div>

          {orderedGroups.length === 0 ? (
            <div className="bento-tile">
              <p className="text-sm text-[#6B6B6B] dark:text-[#A1A1AA]">
                No skills seeded yet. Run <code className="font-mono text-xs">pnpm seed</code> to
                load skills from PostgreSQL.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 md:gap-5">
              {orderedGroups.map((group, idx) => {
                const groupSkills = groupedSkillsMap.get(group) ?? [];
                const wide = idx === 0 || idx === 1;
                return (
                  <BentoMotion
                    key={group}
                    index={idx}
                    className={wide ? "sm:col-span-2 lg:col-span-2" : "sm:col-span-1 lg:col-span-1"}
                  >
                    <div className="bento-tile-interactive h-full">
                      <span className="mono-label">{group}</span>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {groupSkills.map((skill) => (
                          <span
                            key={skill.id}
                            className="rounded-full border border-[#E8E8E4] bg-[#F7F7F5] px-3 py-1.5 text-xs font-semibold text-[#111111] dark:border-[#26262A] dark:bg-[#0B0B0C] dark:text-[#F4F4F5]"
                          >
                            {skill.name}
                          </span>
                        ))}
                      </div>
                    </div>
                  </BentoMotion>
                );
              })}
            </div>
          )}
        </section>

        {/* EXPERIENCE / EDUCATION / CERTIFICATIONS TIMELINE */}
        <section aria-labelledby="timeline-heading">
          <div className="mb-6">
            <p className="mono-label mb-2">Journey</p>
            <h2
              id="timeline-heading"
              className="text-2xl font-bold tracking-tight text-[#111111] sm:text-3xl dark:text-[#F4F4F5]"
            >
              Experience &amp; Milestones
            </h2>
          </div>

          <BentoMotion index={0}>
            <div className="bento-tile">
              {experience.length === 0 ? (
                <p className="text-sm text-[#6B6B6B] dark:text-[#A1A1AA]">
                  Timeline entries will appear here after running{" "}
                  <code className="font-mono text-xs">pnpm seed</code>.
                </p>
              ) : (
                <ol className="relative space-y-8 border-l border-[#E8E8E4] pl-6 dark:border-[#26262A]">
                  {experience.map((item) => {
                    const Icon =
                      item.type === "EDUCATION"
                        ? GraduationCap
                        : item.type === "CERT"
                          ? Award
                          : Briefcase;
                    return (
                      <li key={item.id} className="relative">
                        <span
                          aria-hidden="true"
                          className="absolute -left-[37px] top-1 flex h-6 w-6 items-center justify-center rounded-full border border-[#E8E8E4] bg-white text-[#4F46E5] dark:border-[#26262A] dark:bg-[#151517] dark:text-[#A5B4FC]"
                        >
                          <Icon className="h-3.5 w-3.5" />
                        </span>

                        <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-center">
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="text-base font-bold text-[#111111] dark:text-[#F4F4F5]">
                              {item.title}
                            </h3>
                            <span className="rounded-full bg-[#EEF2FF] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#4F46E5] dark:bg-[#312E81]/60 dark:text-[#C7D2FE]">
                              {item.type}
                            </span>
                          </div>
                          <span className="font-mono text-xs text-[#6B6B6B] dark:text-[#A1A1AA]">
                            {item.startDate} — {item.endDate ?? "Present"}
                          </span>
                        </div>

                        <p className="mt-1 text-sm font-medium text-[#404040] dark:text-[#D4D4D8]">
                          {item.organization}
                        </p>
                        <p className="mt-2 text-sm leading-relaxed text-[#6B6B6B] dark:text-[#A1A1AA]">
                          {item.description}
                        </p>
                      </li>
                    );
                  })}
                </ol>
              )}
            </div>
          </BentoMotion>
        </section>

        {/* CONTACT SECTION */}
        <ContactSection
          email={profile.email}
          githubUrl={profile.githubUrl}
          linkedinUrl={profile.linkedinUrl}
        />
      </main>

      <Footer name={profile.name} />
    </div>
  );
}
