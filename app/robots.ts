import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: ["OAI-SearchBot", "ChatGPT-User", "PerplexityBot", "Claude-SearchBot", "Claude-User", "Googlebot", "bingbot", "*"], allow: "/" },
    ],
    sitemap: "https://soocly.com/sitemap.xml",
    host: "https://soocly.com",
  };
}
