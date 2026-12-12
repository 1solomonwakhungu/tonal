import type { MetadataRoute } from "next";

const SITE_URL = "https://tonal.harlo.dev";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "OAI-SearchBot",
        allow: "/",
        disallow: "/preview/",
      },
      {
        userAgent: "PerplexityBot",
        allow: "/",
        disallow: "/preview/",
      },
      {
        userAgent: "ClaudeBot",
        allow: "/",
        disallow: "/preview/",
      },
      {
        userAgent: "Googlebot",
        allow: "/",
        disallow: "/preview/",
      },
      {
        userAgent: "*",
        allow: "/",
        disallow: "/preview/",
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
