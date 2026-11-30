import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://sumly.cc";

  return {
    rules: [
      // Allow AI search & citation crawlers
      { userAgent: ["OAI-SearchBot", "Claude-SearchBot", "PerplexityBot"], allow: "/" },
      // Opt out of AI model training crawlers without affecting Search indexing
      { userAgent: ["GPTBot", "ClaudeBot", "Google-Extended", "Bytespider", "CCBot"], disallow: "/" },
      // Allow all other crawlers (Googlebot, Bingbot, etc.)
      { userAgent: "*", allow: "/" },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
