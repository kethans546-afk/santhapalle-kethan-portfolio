import { z } from "zod";

export const PROJECT_CATEGORIES = ["Web", "AI/ML", "Other"] as const;

export function sanitizeText(input: string): string {
  return input
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim();
}

export function isSafeHttpOrRelativeUrl(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith("/")) {
    return !trimmed.startsWith("//");
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

const safeUrlSchema = z
  .string()
  .trim()
  .max(500, "URL is too long")
  .refine(isSafeHttpOrRelativeUrl, "Must be a valid http(s) URL or local path");

const optionalSafeUrlSchema = z
  .union([safeUrlSchema, z.literal(""), z.null(), z.undefined()])
  .transform((val) => {
    if (!val || val.trim() === "") return null;
    return val.trim();
  });

export const slugRegex = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export const projectInputSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(2, "Slug must be at least 2 characters")
    .max(80, "Slug must be at most 80 characters")
    .regex(slugRegex, "Slug must be lowercase alphanumeric with hyphens only"),
  title: z
    .string()
    .transform(sanitizeText)
    .pipe(z.string().min(2, "Title is required").max(120, "Title too long")),
  summary: z
    .string()
    .transform(sanitizeText)
    .pipe(z.string().min(10, "Summary must be at least 10 characters").max(260, "Summary too long")),
  description: z
    .string()
    .transform(sanitizeText)
    .pipe(z.string().min(20, "Description must be at least 20 characters").max(10000)),
  problem: z
    .string()
    .transform(sanitizeText)
    .pipe(z.string().min(10, "Problem statement is required").max(4000)),
  solution: z
    .string()
    .transform(sanitizeText)
    .pipe(z.string().min(10, "Solution statement is required").max(4000)),
  features: z
    .array(z.string().transform(sanitizeText).pipe(z.string().min(1).max(200)))
    .min(1, "Add at least one key feature")
    .max(20),
  techStack: z
    .array(z.string().transform(sanitizeText).pipe(z.string().min(1).max(50)))
    .min(1, "Add at least one technology")
    .max(25),
  category: z.enum(PROJECT_CATEGORIES),
  thumbnailUrl: safeUrlSchema,
  images: z.array(safeUrlSchema).max(10).default([]),
  liveUrl: optionalSafeUrlSchema,
  githubUrl: optionalSafeUrlSchema,
  featured: z.boolean().default(false),
  order: z.coerce.number().int().min(0).max(9999).default(0),
  published: z.boolean().default(true),
});

export const projectPatchSchema = projectInputSchema.partial();

export const contactInputSchema = z.object({
  name: z
    .string()
    .transform(sanitizeText)
    .pipe(z.string().min(2, "Please enter your name").max(100, "Name is too long")),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email("Please enter a valid email address")
    .max(160, "Email is too long"),
  message: z
    .string()
    .transform(sanitizeText)
    .pipe(
      z
        .string()
        .min(10, "Message must be at least 10 characters")
        .max(3000, "Message must be under 3000 characters")
    ),
  // Honeypot field: must remain empty for legitimate submissions
  website: z.string().max(200).optional().default(""),
});

export const adminLoginSchema = z.object({
  passcode: z.string().min(1, "Passcode is required").max(200),
});

export type ProjectInput = z.infer<typeof projectInputSchema>;
export type ContactInput = z.infer<typeof contactInputSchema>;
