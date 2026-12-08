import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { newsItems } from "@/lib/news";
import { topicArticles } from "@/lib/topics";

export const dynamic = "force-static";

const staticPaths = ["/", "/about", "/privacy", "/faq", "/news", "/topics"] as const;

function abs(path: string): string {
  return path === "/" ? SITE_URL : `${SITE_URL}${path}`;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const dated = newsItems.filter((item) => item.createdAt);
  const newest = dated.map((item) => item.createdAt!).sort().at(-1);
  const newestTopic = topicArticles.map((item) => item.publishedAt).sort().at(-1);
  const pages: MetadataRoute.Sitemap = staticPaths.map((path) => ({
    url: abs(path),
    ...(path === "/news" && newest ? { lastModified: newest } : {}),
    ...(path === "/topics" && newestTopic ? { lastModified: newestTopic } : {}),
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));
  const articles: MetadataRoute.Sitemap = newsItems.map((item) => ({
    url: abs(`/news/${item.id}`),
    ...(item.createdAt ? { lastModified: item.createdAt } : {}),
    changeFrequency: "monthly",
    priority: 0.6,
  }));
  const topics: MetadataRoute.Sitemap = topicArticles.map((item) => ({
    url: abs(`/topics/${item.id}`),
    lastModified: item.publishedAt,
    changeFrequency: "monthly",
    priority: 0.6,
  }));
  return [...pages, ...articles, ...topics];
}
