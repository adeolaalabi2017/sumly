"use client";

import * as React from "react";
import Link from "next/link";
import { Clock, Star, TrendingUp, X } from "lucide-react";
import { useBookmarks } from "@/components/site/bookmarks";
import { toolBySlug } from "@/lib/registry";
import type { Tool } from "@/lib/registry/types";
import {
  clearRecentCalculations,
  getMostUsedSlugs,
  readRecentCalculations,
  subscribeToolHistory,
  type RecentCalculation,
} from "@/lib/tool-history";

const EMPTY_RECENTS: RecentCalculation[] = [];

export function YourToolsStrip() {
  const { bookmarks, mounted } = useBookmarks();
  const [mostUsed, setMostUsed] = React.useState<Tool[]>([]);

  React.useEffect(() => {
    const sync = () => {
      const slugs = getMostUsedSlugs(5, bookmarks);
      setMostUsed(slugs.map((s) => toolBySlug(s)).filter(Boolean) as Tool[]);
    };
    sync();
    return subscribeToolHistory(sync);
  }, [bookmarks]);

  if (!mounted) return null;

  const pinnedTools = bookmarks.map((s) => toolBySlug(s)).filter(Boolean) as Tool[];
  if (pinnedTools.length === 0 && mostUsed.length === 0) return null;

  return (
    <section aria-labelledby="your-tools-title" className="mb-10 rounded-xl bg-card p-5">
      <div className="flex flex-col gap-4">
        {pinnedTools.length > 0 && (
          <div>
            <div className="mb-2.5 flex items-center gap-2">
              <Star className="h-4 w-4 fill-foreground text-foreground" aria-hidden />
              <h2 id="your-tools-title" className="font-sans text-sm font-semibold text-foreground">
                Your tools ({pinnedTools.length})
              </h2>
            </div>
            <ul className="flex flex-wrap gap-2">
              {pinnedTools.map((t) => (
                <li key={t.slug}>
                  <Link
                    href={`/${t.domain}/${t.slug}`}
                    className="inline-flex min-h-10 items-center rounded-full border-[1.5px] border-input bg-card px-3.5 text-sm font-medium text-foreground transition-colors hover:bg-accent"
                  >
                    {t.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        {mostUsed.length > 0 && (
          <div>
            <div className="mb-2.5 flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-muted-foreground" aria-hidden />
              <h2
                id={pinnedTools.length === 0 ? "your-tools-title" : "most-used-title"}
                className="font-sans text-sm font-semibold text-foreground"
              >
                Most used
              </h2>
            </div>
            <ul className="flex flex-wrap gap-2">
              {mostUsed.map((t) => (
                <li key={t.slug}>
                  <Link
                    href={`/${t.domain}/${t.slug}`}
                    className="inline-flex min-h-10 items-center rounded-full border-[1.5px] border-input bg-card px-3.5 text-sm font-medium text-foreground transition-colors hover:bg-accent"
                  >
                    {t.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}

export function RecentCalculationsSection() {
  const [mounted, setMounted] = React.useState(false);
  const [recents, setRecents] = React.useState<RecentCalculation[]>(EMPTY_RECENTS);

  React.useEffect(() => {
    setMounted(true);
    const sync = () => setRecents(readRecentCalculations());
    sync();
    return subscribeToolHistory(sync);
  }, []);

  if (!mounted || recents.length === 0) return null;

  const validRecents = recents
    .map((item) => {
      const tool = toolBySlug(item.slug);
      return tool ? { ...item, tool } : null;
    })
    .filter(Boolean) as Array<RecentCalculation & { tool: Tool }>;

  if (validRecents.length === 0) return null;

  return (
    <section aria-labelledby="recent-calcs-title" className="mb-12">
      <div className="flex items-baseline justify-between gap-4">
        <div className="flex items-center gap-2">
          <Clock className="h-4 w-4 text-muted-foreground" aria-hidden />
          <h2 id="recent-calcs-title" className="text-display-md">
            Recent calculations
          </h2>
        </div>
        <button
          type="button"
          onClick={() => clearRecentCalculations()}
          className="inline-flex min-h-10 items-center gap-1 rounded-md px-2.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
          aria-label="Clear recent calculations"
        >
          <X className="h-3.5 w-3.5" aria-hidden />
          Clear
        </button>
      </div>
      <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {validRecents.map((item) => (
          <Link
            key={item.url}
            href={item.url}
            className="flex flex-col justify-between gap-2 rounded-xl border-[1.5px] border-input bg-card p-4 transition-colors hover:bg-accent"
          >
            <span className="text-base font-semibold leading-snug">{item.tool.name}</span>
            <span className="truncate font-mono text-xs text-muted-foreground">{item.summary}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
