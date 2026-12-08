import crypto from "node:crypto";
import { prisma } from "@/lib/prisma";

const MAX_REQUESTS_PER_HOUR = 3;
const WINDOW_MS = 60 * 60 * 1000;

// In-memory fallback when database is unreachable in local/unit contexts
const memoryBuckets = new Map<string, number[]>();

export function extractClientIp(headers: Headers): string {
  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  return "127.0.0.1";
}

export function hashIp(ip: string): string {
  const salt = process.env.ADMIN_PASSCODE || "portfolio-rate-limit-salt";
  return crypto.createHash("sha256").update(`${salt}:${ip}`).digest("hex");
}

export function checkMemoryRateLimit(ipHash: string, nowMs = Date.now()): {
  allowed: boolean;
  remaining: number;
} {
  const cutoff = nowMs - WINDOW_MS;
  const timestamps = (memoryBuckets.get(ipHash) ?? []).filter((ts) => ts > cutoff);
  if (timestamps.length >= MAX_REQUESTS_PER_HOUR) {
    memoryBuckets.set(ipHash, timestamps);
    return { allowed: false, remaining: 0 };
  }
  timestamps.push(nowMs);
  memoryBuckets.set(ipHash, timestamps);
  return { allowed: true, remaining: MAX_REQUESTS_PER_HOUR - timestamps.length };
}

export async function checkContactRateLimit(ipHash: string): Promise<{
  allowed: boolean;
  remaining: number;
}> {
  const cutoffDate = new Date(Date.now() - WINDOW_MS);
  try {
    const recentCount = await prisma.message.count({
      where: {
        ipHash,
        createdAt: {
          gte: cutoffDate,
        },
      },
    });
    if (recentCount >= MAX_REQUESTS_PER_HOUR) {
      return { allowed: false, remaining: 0 };
    }
    return { allowed: true, remaining: MAX_REQUESTS_PER_HOUR - recentCount };
  } catch {
    return checkMemoryRateLimit(ipHash);
  }
}

export function resetMemoryRateLimitForTests() {
  memoryBuckets.clear();
}
