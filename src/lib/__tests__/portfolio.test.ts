import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { createAdminSessionToken, verifyAdminSessionToken, verifyPasscode } from "@/lib/auth";
import { checkMemoryRateLimit, extractClientIp, hashIp, resetMemoryRateLimitForTests } from "@/lib/rate-limit";
import { contactInputSchema, isSafeHttpOrRelativeUrl, projectInputSchema } from "@/lib/validation";

describe("validation schemas", () => {
  it("accepts valid project input and normalizes optional URLs", () => {
    const result = projectInputSchema.parse({
      slug: "jeevansetu",
      title: "JeevanSetu",
      summary: "Emergency multi-agency coordination platform.",
      description: "Full markdown description with enough length for validation.",
      problem: "Fragmented emergency dispatch workflows.",
      solution: "Unified Spring Boot and FastAPI coordination engine.",
      features: ["Real-time triage", "Hospital bed lookup"],
      techStack: ["Java 21", "Spring Boot", "FastAPI"],
      category: "Web",
      thumbnailUrl: "/images/projects/jeevansetu.svg",
      images: [],
      liveUrl: "",
      githubUrl: "https://github.com/chetanveerabomma-blip/JeevanSetu",
      featured: true,
      order: 1,
      published: true,
    });

    expect(result.liveUrl).toBeNull();
    expect(result.githubUrl).toBe("https://github.com/chetanveerabomma-blip/JeevanSetu");
  });

  it("rejects javascript: URLs and malformed slugs", () => {
    expect(isSafeHttpOrRelativeUrl("javascript:alert(1)")).toBe(false);
    expect(isSafeHttpOrRelativeUrl("//evil.example")).toBe(false);
    expect(isSafeHttpOrRelativeUrl("/images/avatar.svg")).toBe(true);
    expect(isSafeHttpOrRelativeUrl("https://vercel.com")).toBe(true);

    const bad = projectInputSchema.safeParse({
      slug: "Invalid Slug!",
      title: "Bad",
      summary: "Too short",
      description: "short",
      problem: "short",
      solution: "short",
      features: [],
      techStack: [],
      category: "Web",
      thumbnailUrl: "javascript:alert(1)",
    });
    expect(bad.success).toBe(false);
  });

  it("validates contact input and preserves honeypot field", () => {
    const parsed = contactInputSchema.parse({
      name: "  Alex Dev  ",
      email: "ALEX@EXAMPLE.COM",
      message: "Hello Santhapalle Kethan, let us connect about a software internship!",
      website: "",
    });
    expect(parsed.name).toBe("Alex Dev");
    expect(parsed.email).toBe("alex@example.com");
    expect(parsed.website).toBe("");
  });
});

describe("admin auth helpers", () => {
  const originalPasscode = process.env.ADMIN_PASSCODE;

  beforeEach(() => {
    process.env.ADMIN_PASSCODE = "super-secret-test-passcode";
  });

  afterEach(() => {
    process.env.ADMIN_PASSCODE = originalPasscode;
  });

  it("verifies passcodes in constant time", () => {
    expect(verifyPasscode("super-secret-test-passcode")).toBe(true);
    expect(verifyPasscode("wrong-passcode")).toBe(false);
  });

  it("creates and verifies signed HMAC session tokens and rejects tampering or expiry", () => {
    const now = 1_700_000_000_000;
    const token = createAdminSessionToken(now);
    expect(verifyAdminSessionToken(token, now + 10_000)).toBe(true);
    expect(verifyAdminSessionToken(`${token}tampered`, now + 10_000)).toBe(false);
    expect(verifyAdminSessionToken(token, now + 60 * 60 * 13 * 1000)).toBe(false);
  });
});

describe("rate limiting helpers", () => {
  beforeEach(() => {
    resetMemoryRateLimitForTests();
  });

  it("enforces max 3 contact submissions per hour per IP hash", () => {
    const ipHash = hashIp("203.0.113.10");
    const now = 1_700_000_000_000;

    expect(checkMemoryRateLimit(ipHash, now).allowed).toBe(true);
    expect(checkMemoryRateLimit(ipHash, now + 1000).allowed).toBe(true);
    expect(checkMemoryRateLimit(ipHash, now + 2000).allowed).toBe(true);
    expect(checkMemoryRateLimit(ipHash, now + 3000).allowed).toBe(false);
    // Allowed again after 1 hour window passes
    expect(checkMemoryRateLimit(ipHash, now + 60 * 60 * 1000 + 5000).allowed).toBe(true);
  });

  it("extracts first IP from x-forwarded-for", () => {
    const headers = new Headers({
      "x-forwarded-for": "198.51.100.2, 10.0.0.1",
    });
    expect(extractClientIp(headers)).toBe("198.51.100.2");
  });
});
