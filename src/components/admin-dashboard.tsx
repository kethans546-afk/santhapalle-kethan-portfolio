"use client";

import {
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  LogOut,
  Pencil,
  Plus,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import Link from "next/link";
import { FormEvent, useCallback, useEffect, useState } from "react";
import type { SerializedProject } from "@/components/projects-section";

interface AdminDashboardProps {
  initialAuthenticated: boolean;
}

interface ProjectFormState {
  title: string;
  slug: string;
  summary: string;
  description: string;
  problem: string;
  solution: string;
  featuresText: string;
  techStackText: string;
  category: "Web" | "AI/ML" | "Other";
  thumbnailUrl: string;
  imagesText: string;
  liveUrl: string;
  githubUrl: string;
  featured: boolean;
  published: boolean;
  order: number;
}

const EMPTY_FORM: ProjectFormState = {
  title: "",
  slug: "",
  summary: "",
  description: "",
  problem: "",
  solution: "",
  featuresText: "",
  techStackText: "",
  category: "Web",
  thumbnailUrl: "/images/projects/railconnect.svg",
  imagesText: "",
  liveUrl: "",
  githubUrl: "",
  featured: false,
  published: true,
  order: 0,
};

function toSlug(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

function projectToForm(project: SerializedProject): ProjectFormState {
  const category =
    project.category === "AI/ML" || project.category === "Other" ? project.category : "Web";
  return {
    title: project.title,
    slug: project.slug,
    summary: project.summary,
    description: project.description,
    problem: project.problem,
    solution: project.solution,
    featuresText: project.features.join("\n"),
    techStackText: project.techStack.join(", "),
    category,
    thumbnailUrl: project.thumbnailUrl,
    imagesText: project.images.join("\n"),
    liveUrl: project.liveUrl ?? "",
    githubUrl: project.githubUrl ?? "",
    featured: project.featured,
    published: project.published,
    order: project.order,
  };
}

export function AdminDashboard({ initialAuthenticated }: AdminDashboardProps) {
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [passcode, setPasscode] = useState("");
  const [authError, setAuthError] = useState("");
  const [authLoading, setAuthLoading] = useState(false);

  const [projects, setProjects] = useState<SerializedProject[]>([]);
  const [loadingProjects, setLoadingProjects] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState<ProjectFormState>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const loadProjects = useCallback(async () => {
    setLoadingProjects(true);
    try {
      const res = await fetch("/api/projects?all=true", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        setProjects(data.projects ?? []);
      }
    } finally {
      setLoadingProjects(false);
    }
  }, []);

  useEffect(() => {
    if (authenticated) {
      loadProjects();
    }
  }, [authenticated, loadProjects]);

  async function handleLogin(e: FormEvent) {
    e.preventDefault();
    setAuthError("");
    setAuthLoading(true);

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ passcode }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setAuthError(data.error || "Invalid passcode.");
        return;
      }
      setPasscode("");
      setAuthenticated(true);
    } catch {
      setAuthError("Failed to connect to login endpoint.");
    } finally {
      setAuthLoading(false);
    }
  }

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    setAuthenticated(false);
    setProjects([]);
    setShowForm(false);
    setEditingId(null);
  }

  function openCreateForm() {
    setEditingId(null);
    setForm({ ...EMPTY_FORM, order: projects.length + 1 });
    setShowForm(true);
    setStatusMessage(null);
  }

  function openEditForm(project: SerializedProject) {
    setEditingId(project.id);
    setForm(projectToForm(project));
    setShowForm(true);
    setStatusMessage(null);
  }

  async function handleSaveProject(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    setStatusMessage(null);

    const payload = {
      title: form.title,
      slug: form.slug,
      summary: form.summary,
      description: form.description,
      problem: form.problem,
      solution: form.solution,
      features: form.featuresText
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean),
      techStack: form.techStackText
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean),
      category: form.category,
      thumbnailUrl: form.thumbnailUrl,
      images: form.imagesText
        .split("\n")
        .map((url) => url.trim())
        .filter(Boolean),
      liveUrl: form.liveUrl.trim() || null,
      githubUrl: form.githubUrl.trim() || null,
      featured: form.featured,
      published: form.published,
      order: Number(form.order) || 0,
    };

    try {
      const url = editingId ? `/api/projects/${editingId}` : "/api/projects";
      const method = editingId ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        const detailMsg =
          data.details && typeof data.details === "object"
            ? Object.entries(data.details)
                .map(([k, v]) => `${k}: ${(v as string[]).join(", ")}`)
                .join(" | ")
            : null;
        setStatusMessage({
          type: "error",
          text: detailMsg || data.error || "Failed to save project.",
        });
        return;
      }

      setStatusMessage({
        type: "success",
        text: editingId
          ? `Updated "${data.project.title}" and revalidated live pages.`
          : `Created "${data.project.title}" and published to the portfolio.`,
      });
      setShowForm(false);
      setEditingId(null);
      await loadProjects();
    } catch {
      setStatusMessage({
        type: "error",
        text: "Network error while saving project.",
      });
    } finally {
      setSaving(false);
    }
  }

  async function toggleField(project: SerializedProject, field: "published" | "featured") {
    const res = await fetch(`/api/projects/${project.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ [field]: !project[field] }),
    });
    if (res.ok) {
      await loadProjects();
      setStatusMessage({
        type: "success",
        text: `Updated ${field} status for "${project.title}".`,
      });
    } else {
      setStatusMessage({ type: "error", text: `Could not update ${field} status.` });
    }
  }

  async function handleDelete(id: string) {
    const res = await fetch(`/api/projects/${id}`, { method: "DELETE" });
    setConfirmDeleteId(null);
    if (res.ok) {
      await loadProjects();
      setStatusMessage({ type: "success", text: "Project deleted." });
    } else {
      setStatusMessage({ type: "error", text: "Failed to delete project." });
    }
  }

  if (!authenticated) {
    return (
      <div className="mx-auto max-w-md py-16">
        <div className="bento-tile">
          <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-[#EEF2FF] text-[#4F46E5] dark:bg-[#312E81]/60 dark:text-[#A5B4FC]">
            <Lock className="h-5 w-5" aria-hidden="true" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-[#111111] dark:text-[#F4F4F5]">
            Admin Sign In
          </h1>
          <p className="mt-1.5 text-sm text-[#6B6B6B] dark:text-[#A1A1AA]">
            Enter the configured <code className="font-mono text-xs">ADMIN_PASSCODE</code> to manage
            portfolio projects in PostgreSQL.
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="admin-passcode"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#6B6B6B] dark:text-[#A1A1AA]"
              >
                Passcode
              </label>
              <input
                id="admin-passcode"
                type="password"
                required
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                placeholder="••••••••••••"
                className="w-full rounded-xl border border-[#E8E8E4] bg-[#F7F7F5] px-4 py-2.5 text-sm text-[#111111] focus:border-[#4F46E5] focus:bg-white focus:outline-none dark:border-[#26262A] dark:bg-[#0B0B0C] dark:text-[#F4F4F5]"
              />
            </div>

            {authError && (
              <p role="alert" className="text-sm font-medium text-red-600 dark:text-red-400">
                {authError}
              </p>
            )}

            <button
              type="submit"
              disabled={authLoading}
              className="btn-primary w-full disabled:opacity-60"
            >
              {authLoading ? "Verifying..." : "Unlock Project Manager"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="bento-tile flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="mono-label">PostgreSQL CMS</p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-[#111111] dark:text-[#F4F4F5]">
            Project Manager
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button type="button" onClick={openCreateForm} className="btn-primary">
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>New Project</span>
          </button>
          <Link href="/" className="btn-secondary">
            View Live Site
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="btn-secondary text-[#6B6B6B] hover:text-red-600 dark:text-[#A1A1AA]"
          >
            <LogOut className="h-4 w-4" aria-hidden="true" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      {statusMessage && (
        <div
          role="status"
          className={`flex items-center justify-between rounded-2xl border p-4 text-sm ${
            statusMessage.type === "success"
              ? "border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-200"
              : "border-red-200 bg-red-50 text-red-900 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-200"
          }`}
        >
          <span className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{statusMessage.text}</span>
          </span>
          <button
            type="button"
            onClick={() => setStatusMessage(null)}
            aria-label="Dismiss notification"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {showForm && (
        <div className="bento-tile">
          <div className="mb-6 flex items-center justify-between border-b border-[#E8E8E4] pb-4 dark:border-[#26262A]">
            <h2 className="text-xl font-bold text-[#111111] dark:text-[#F4F4F5]">
              {editingId ? "Edit Project" : "Create Project"}
            </h2>
            <button
              type="button"
              onClick={() => {
                setShowForm(false);
                setEditingId(null);
              }}
              aria-label="Close form"
              className="rounded-full p-2 text-[#6B6B6B] hover:bg-[#F7F7F5] dark:hover:bg-[#26262A]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <form onSubmit={handleSaveProject} className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#6B6B6B] dark:text-[#A1A1AA]">
                Title *
              </label>
              <input
                type="text"
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="w-full rounded-xl border border-[#E8E8E4] bg-[#F7F7F5] px-3.5 py-2 text-sm dark:border-[#26262A] dark:bg-[#0B0B0C]"
              />
            </div>

            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label className="text-xs font-semibold uppercase tracking-wider text-[#6B6B6B] dark:text-[#A1A1AA]">
                  Slug *
                </label>
                <button
                  type="button"
                  onClick={() => setForm({ ...form, slug: toSlug(form.title) })}
                  className="text-xs font-medium text-[#4F46E5] hover:underline dark:text-[#A5B4FC]"
                >
                  Generate from title
                </button>
              </div>
              <input
                type="text"
                required
                value={form.slug}
                onChange={(e) => setForm({ ...form, slug: e.target.value })}
                placeholder="my-project-slug"
                className="w-full rounded-xl border border-[#E8E8E4] bg-[#F7F7F5] px-3.5 py-2 font-mono text-sm dark:border-[#26262A] dark:bg-[#0B0B0C]"
              />
            </div>

            <div className="md:col-span-2">
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#6B6B6B] dark:text-[#A1A1AA]">
                One-line Summary *
              </label>
              <input
                type="text"
                required
                value={form.summary}
                onChange={(e) => setForm({ ...form, summary: e.target.value })}
                className="w-full rounded-xl border border-[#E8E8E4] bg-[#F7F7F5] px-3.5 py-2 text-sm dark:border-[#26262A] dark:bg-[#0B0B0C]"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#6B6B6B] dark:text-[#A1A1AA]">
                Category *
              </label>
              <select
                value={form.category}
                onChange={(e) =>
                  setForm({ ...form, category: e.target.value as "Web" | "AI/ML" | "Other" })
                }
                className="w-full rounded-xl border border-[#E8E8E4] bg-[#F7F7F5] px-3.5 py-2 text-sm dark:border-[#26262A] dark:bg-[#0B0B0C]"
              >
                <option value="Web">Web</option>
                <option value="AI/ML">AI/ML</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#6B6B6B] dark:text-[#A1A1AA]">
                Display Order
              </label>
              <input
                type="number"
                min={0}
                value={form.order}
                onChange={(e) => setForm({ ...form, order: Number(e.target.value) })}
                className="w-full rounded-xl border border-[#E8E8E4] bg-[#F7F7F5] px-3.5 py-2 text-sm dark:border-[#26262A] dark:bg-[#0B0B0C]"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#6B6B6B] dark:text-[#A1A1AA]">
                Thumbnail URL *
              </label>
              <input
                type="text"
                required
                value={form.thumbnailUrl}
                onChange={(e) => setForm({ ...form, thumbnailUrl: e.target.value })}
                className="w-full rounded-xl border border-[#E8E8E4] bg-[#F7F7F5] px-3.5 py-2 font-mono text-sm dark:border-[#26262A] dark:bg-[#0B0B0C]"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#6B6B6B] dark:text-[#A1A1AA]">
                Tech Stack (comma-separated) *
              </label>
              <input
                type="text"
                required
                value={form.techStackText}
                onChange={(e) => setForm({ ...form, techStackText: e.target.value })}
                placeholder="Next.js, TypeScript, PostgreSQL"
                className="w-full rounded-xl border border-[#E8E8E4] bg-[#F7F7F5] px-3.5 py-2 text-sm dark:border-[#26262A] dark:bg-[#0B0B0C]"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#6B6B6B] dark:text-[#A1A1AA]">
                Live URL
              </label>
              <input
                type="url"
                value={form.liveUrl}
                onChange={(e) => setForm({ ...form, liveUrl: e.target.value })}
                placeholder="https://..."
                className="w-full rounded-xl border border-[#E8E8E4] bg-[#F7F7F5] px-3.5 py-2 text-sm dark:border-[#26262A] dark:bg-[#0B0B0C]"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#6B6B6B] dark:text-[#A1A1AA]">
                GitHub URL
              </label>
              <input
                type="url"
                value={form.githubUrl}
                onChange={(e) => setForm({ ...form, githubUrl: e.target.value })}
                placeholder="https://github.com/..."
                className="w-full rounded-xl border border-[#E8E8E4] bg-[#F7F7F5] px-3.5 py-2 text-sm dark:border-[#26262A] dark:bg-[#0B0B0C]"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#6B6B6B] dark:text-[#A1A1AA]">
                Problem Statement *
              </label>
              <textarea
                rows={3}
                required
                value={form.problem}
                onChange={(e) => setForm({ ...form, problem: e.target.value })}
                className="w-full rounded-xl border border-[#E8E8E4] bg-[#F7F7F5] px-3.5 py-2 text-sm dark:border-[#26262A] dark:bg-[#0B0B0C]"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#6B6B6B] dark:text-[#A1A1AA]">
                Solution *
              </label>
              <textarea
                rows={3}
                required
                value={form.solution}
                onChange={(e) => setForm({ ...form, solution: e.target.value })}
                className="w-full rounded-xl border border-[#E8E8E4] bg-[#F7F7F5] px-3.5 py-2 text-sm dark:border-[#26262A] dark:bg-[#0B0B0C]"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#6B6B6B] dark:text-[#A1A1AA]">
                Key Features (one per line) *
              </label>
              <textarea
                rows={4}
                required
                value={form.featuresText}
                onChange={(e) => setForm({ ...form, featuresText: e.target.value })}
                placeholder={"Feature one\nFeature two"}
                className="w-full rounded-xl border border-[#E8E8E4] bg-[#F7F7F5] px-3.5 py-2 text-sm dark:border-[#26262A] dark:bg-[#0B0B0C]"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#6B6B6B] dark:text-[#A1A1AA]">
                Screenshots (one URL/path per line)
              </label>
              <textarea
                rows={4}
                value={form.imagesText}
                onChange={(e) => setForm({ ...form, imagesText: e.target.value })}
                placeholder="/images/projects/railconnect.svg"
                className="w-full rounded-xl border border-[#E8E8E4] bg-[#F7F7F5] px-3.5 py-2 font-mono text-sm dark:border-[#26262A] dark:bg-[#0B0B0C]"
              />
            </div>

            <div className="md:col-span-2">
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#6B6B6B] dark:text-[#A1A1AA]">
                Markdown Description *
              </label>
              <textarea
                rows={5}
                required
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                className="w-full rounded-xl border border-[#E8E8E4] bg-[#F7F7F5] px-3.5 py-2 font-mono text-sm dark:border-[#26262A] dark:bg-[#0B0B0C]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-6 md:col-span-2">
              <label className="inline-flex items-center gap-2 text-sm font-medium">
                <input
                  type="checkbox"
                  checked={form.published}
                  onChange={(e) => setForm({ ...form, published: e.target.checked })}
                  className="h-4 w-4 rounded border-[#E8E8E4] accent-[#4F46E5]"
                />
                Published
              </label>

              <label className="inline-flex items-center gap-2 text-sm font-medium">
                <input
                  type="checkbox"
                  checked={form.featured}
                  onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                  className="h-4 w-4 rounded border-[#E8E8E4] accent-[#4F46E5]"
                />
                Featured (large bento tile)
              </label>
            </div>

            <div className="flex items-center gap-3 md:col-span-2">
              <button type="submit" disabled={saving} className="btn-primary disabled:opacity-60">
                {saving ? "Saving..." : editingId ? "Save Changes" : "Create Project"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setEditingId(null);
                }}
                className="btn-secondary"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="bento-tile">
        <h2 className="mb-4 text-lg font-bold text-[#111111] dark:text-[#F4F4F5]">
          All Projects ({projects.length})
        </h2>

        {loadingProjects ? (
          <p className="text-sm text-[#6B6B6B] dark:text-[#A1A1AA]">Loading projects...</p>
        ) : projects.length === 0 ? (
          <p className="text-sm text-[#6B6B6B] dark:text-[#A1A1AA]">
            No projects in the database yet. Click &ldquo;New Project&rdquo; to add one.
          </p>
        ) : (
          <div className="divide-y divide-[#E8E8E4] dark:divide-[#26262A]">
            {projects.map((project) => (
              <div
                key={project.id}
                className="flex flex-col justify-between gap-4 py-4 first:pt-0 last:pb-0 md:flex-row md:items-center"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold text-[#111111] dark:text-[#F4F4F5]">
                      {project.title}
                    </span>
                    <span className="rounded-full border border-[#E8E8E4] px-2 py-0.5 font-mono text-[11px] text-[#6B6B6B] dark:border-[#26262A] dark:text-[#A1A1AA]">
                      {project.category}
                    </span>
                    <span
                      className={`rounded-full px-2 py-0.5 font-mono text-[11px] font-semibold ${
                        project.published
                          ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300"
                          : "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400"
                      }`}
                    >
                      {project.published ? "Published" : "Draft"}
                    </span>
                    {project.featured && (
                      <span className="rounded-full bg-[#EEF2FF] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#4F46E5] dark:bg-[#312E81]/60 dark:text-[#C7D2FE]">
                        Featured
                      </span>
                    )}
                  </div>
                  <p className="mt-1 truncate text-sm text-[#6B6B6B] dark:text-[#A1A1AA]">
                    /{project.slug} · {project.summary}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => toggleField(project, "published")}
                    title={project.published ? "Unpublish" : "Publish"}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#E8E8E4] px-3 py-1.5 text-xs font-medium hover:border-[#4F46E5] dark:border-[#26262A]"
                  >
                    {project.published ? (
                      <>
                        <Eye className="h-3.5 w-3.5 text-emerald-600" />
                        <span>Published</span>
                      </>
                    ) : (
                      <>
                        <EyeOff className="h-3.5 w-3.5 text-[#6B6B6B]" />
                        <span>Draft</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleField(project, "featured")}
                    title="Toggle Featured"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#E8E8E4] px-3 py-1.5 text-xs font-medium hover:border-[#4F46E5] dark:border-[#26262A]"
                  >
                    <Sparkles
                      className={`h-3.5 w-3.5 ${
                        project.featured ? "text-[#4F46E5]" : "text-[#6B6B6B]"
                      }`}
                    />
                    <span>Featured</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => openEditForm(project)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#E8E8E4] px-3 py-1.5 text-xs font-medium hover:border-[#4F46E5] dark:border-[#26262A]"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                    <span>Edit</span>
                  </button>

                  {confirmDeleteId === project.id ? (
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleDelete(project.id)}
                        className="rounded-full bg-red-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-700"
                      >
                        Confirm
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(null)}
                        className="rounded-full border border-[#E8E8E4] px-2.5 py-1.5 text-xs dark:border-[#26262A]"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(project.id)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#E8E8E4] px-3 py-1.5 text-xs font-medium text-red-600 hover:border-red-400 dark:border-[#26262A] dark:text-red-400"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span>Delete</span>
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
