import type { MetadataRoute } from "next";
import { blogPosts } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.ferrax.in";
  const updatedAt = "2026-12-29";
  const paths = [
    "",
    "/services/ai-data-services",
    "/medical-transcription",
    "/us-property-title-search",
    "/services/event-promotion-distribution",
    "/technology",
    "/digital-growth",
    "/services",
    "/services/digital-marketing",
    "/services/performance-marketing",
    "/services/seo",
    "/services/social-media-marketing",
    "/services/web-development",
    "/services/e-commerce",
    "/services/branding",
    "/services/lead-generation",
    "/services/crm-automation",
    "/services/ai-solutions",
    "/industries",
    "/industries/real-estate",
    "/industries/manufacturing",
    "/industries/healthcare",
    "/industries/education",
    "/industries/retail",
    "/industries/hospitality",
    "/process",
    "/pricing",
    "/about",
    "/work",
    "/resources",
    "/blog",
    ...blogPosts.map((post) => `/blog/${post.slug}`),
    "/contact",
    "/free-growth-audit",
  ];
  return paths.map((path) => ({
    url: `${siteUrl}${path}`,
    lastModified: path.startsWith("/blog/")
      ? blogPosts.find((post) => `/blog/${post.slug}` === path)?.date ?? updatedAt
      : updatedAt,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : path === "/services/ai-data-services" ? 0.95 : path === "/services/event-promotion-distribution" ? 0.85 : 0.7,
  }));
}
