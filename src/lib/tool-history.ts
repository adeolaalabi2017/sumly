"use client";

export const TOOL_USAGE_KEY = "sumly_tool_usage";
export const RECENT_CALCS_KEY = "sumly_recent_calculations";
const HISTORY_EVENT = "sumly:tool-history";

export interface RecentCalculation {
  slug: string;
  url: string;
  summary: string;
  updatedAt: number;
}

function emitChange() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(HISTORY_EVENT));
  }
}

export function subscribeToolHistory(listener: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const onStorage = (e: StorageEvent) => {
    if (e.key === TOOL_USAGE_KEY || e.key === RECENT_CALCS_KEY) {
      listener();
    }
  };
  window.addEventListener(HISTORY_EVENT, listener);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(HISTORY_EVENT, listener);
    window.removeEventListener("storage", onStorage);
  };
}

export function readToolUsage(storage: Storage | undefined = typeof localStorage !== "undefined" ? localStorage : undefined): Record<string, number> {
  if (!storage) return {};
  try {
    const raw = storage.getItem(TOOL_USAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};
    const result: Record<string, number> = {};
    for (const [k, v] of Object.entries(parsed)) {
      if (typeof v === "number" && Number.isFinite(v) && v > 0) {
        result[k] = v;
      }
    }
    return result;
  } catch {
    return {};
  }
}

export function recordToolUsage(
  slug: string,
  storage: Storage | undefined = typeof localStorage !== "undefined" ? localStorage : undefined
): Record<string, number> {
  if (!storage || !slug) return {};
  const current = readToolUsage(storage);
  const next = { ...current, [slug]: (current[slug] || 0) + 1 };
  try {
    storage.setItem(TOOL_USAGE_KEY, JSON.stringify(next));
    emitChange();
  } catch {}
  return next;
}

export function getMostUsedSlugs(
  limit = 5,
  excludeSlugs: string[] = [],
  storage: Storage | undefined = typeof localStorage !== "undefined" ? localStorage : undefined
): string[] {
  const usage = readToolUsage(storage);
  const excluded = new Set(excludeSlugs);
  return Object.entries(usage)
    .filter(([slug]) => !excluded.has(slug))
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([slug]) => slug);
}

function formatParamsSummary(search: string): string {
  const params = new URLSearchParams(search);
  const parts: string[] = [];
  params.forEach((value, key) => {
    if (parts.length >= 3) return;
    const cleanVal = value.length > 18 ? `${value.slice(0, 17)}…` : value;
    parts.push(`${key}: ${cleanVal}`);
  });
  return parts.join(" · ");
}

export function readRecentCalculations(
  storage: Storage | undefined = typeof localStorage !== "undefined" ? localStorage : undefined
): RecentCalculation[] {
  if (!storage) return [];
  try {
    const raw = storage.getItem(RECENT_CALCS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is RecentCalculation =>
        Boolean(item) &&
        typeof item.slug === "string" &&
        typeof item.url === "string" &&
        typeof item.summary === "string" &&
        typeof item.updatedAt === "number"
    );
  } catch {
    return [];
  }
}

export function recordRecentCalculation(
  url: string,
  now = Date.now(),
  storage: Storage | undefined = typeof localStorage !== "undefined" ? localStorage : undefined
): RecentCalculation[] {
  if (!storage || !url.includes("?")) return readRecentCalculations(storage);
  const [pathname, search] = url.split("?", 2);
  if (!search) return readRecentCalculations(storage);
  const segments = pathname.split("/").filter(Boolean);
  const slug = segments[segments.length - 1];
  if (!slug) return readRecentCalculations(storage);

  const summary = formatParamsSummary(search);
  if (!summary) return readRecentCalculations(storage);

  const entry: RecentCalculation = { slug, url, summary, updatedAt: now };
  const current = readRecentCalculations(storage);

  let next: RecentCalculation[];
  if (current.length > 0 && current[0].slug === slug && now - current[0].updatedAt < 10_000) {
    next = [entry, ...current.slice(1)];
  } else {
    next = [entry, ...current.filter((item) => item.url !== url)].slice(0, 6);
  }

  try {
    storage.setItem(RECENT_CALCS_KEY, JSON.stringify(next));
    emitChange();
  } catch {}
  return next;
}

export function clearRecentCalculations(
  storage: Storage | undefined = typeof localStorage !== "undefined" ? localStorage : undefined
): void {
  if (!storage) return;
  try {
    storage.removeItem(RECENT_CALCS_KEY);
    emitChange();
  } catch {}
}
