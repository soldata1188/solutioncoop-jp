import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { topicArticles } from "@/lib/topics";

export const dynamic = "force-static";

const staticPaths = ["/", "/about", "/privacy", "/faq", "/topics"] as const;

function abs(path: string): string {
  return path === "/" ? SITE_URL : `${SITE_URL}${path}`;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const newestTopic = topicArticles.map((item) => item.publishedAt).sort().at(-1);
  const pages: MetadataRoute.Sitemap = staticPaths.map((path) => ({
    url: abs(path),
    ...(path === "/topics" && newestTopic ? { lastModified: newestTopic } : {}),
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));
  const topics: MetadataRoute.Sitemap = topicArticles.map((item) => ({
    url: abs(`/topics/${item.id}`),
    lastModified: item.publishedAt,
    changeFrequency: "monthly",
    priority: 0.6,
  }));
  return [...pages, ...topics];
}
