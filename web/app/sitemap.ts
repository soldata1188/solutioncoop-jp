import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { newsItems } from "@/lib/news";

export const dynamic = "force-static";

const staticPaths = ["/", "/about", "/privacy", "/faq", "/news"] as const;

function abs(path: string): string {
  return path === "/" ? SITE_URL : `${SITE_URL}${path}`;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const dated = newsItems.filter((item) => item.createdAt);
  const newest = dated.map((item) => item.createdAt!).sort().at(-1);
  const pages: MetadataRoute.Sitemap = staticPaths.map((path) => ({
    url: abs(path),
    ...(path === "/news" && newest ? { lastModified: newest } : {}),
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));
  const articles: MetadataRoute.Sitemap = newsItems.map((item) => ({
    url: abs(`/news/${item.id}`),
    ...(item.createdAt ? { lastModified: item.createdAt } : {}),
    changeFrequency: "monthly",
    priority: 0.6,
  }));
  return [...pages, ...articles];
}
